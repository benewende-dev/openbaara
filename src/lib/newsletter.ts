// ─── Newsletter : inscription avec double confirmation ───
// 1. L'inscription crée (ou réactive) une ligne « pending » et envoie un lien de confirmation.
// 2. Le lien ouvre une page qui demande un clic : un antivirus qui visite le lien ne confirme rien.
// 3. Chaque e-mail porte un lien de désinscription permanent.
// La base ne garde que l'empreinte du jeton de confirmation.

import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { prisma } from "@/lib/db";
import { escapeHtml, isEmailConfigured, sendLeadEmail } from "@/lib/email";

export type Lang = "fr" | "en";

/** Durée de validité d'un lien de confirmation. */
export const CONFIRM_DAYS = 7;
/** Délai minimal entre deux e-mails de confirmation pour une même adresse. */
export const RESEND_MINUTES = 2;

const sha256 = (v: string) => createHash("sha256").update(v).digest("hex");
const token = () => randomBytes(32).toString("base64url");

export const SOURCES = ["accueil", "ventures", "cv"] as const;
export type Source = (typeof SOURCES)[number];
export const sourceOf = (v: unknown): Source | null =>
  SOURCES.includes(v as Source) ? (v as Source) : null;

/** Faut-il (r)envoyer un lien de confirmation ? Pur, pour les tests. */
export function shouldSendConfirmation(
  row: { status: "pending" | "confirmed" | "unsubscribed"; confirmSentAt: Date | null } | null,
  now: Date,
): boolean {
  if (!row) return true;
  if (row.status === "confirmed") return false;
  if (row.status === "unsubscribed") return true;
  return !row.confirmSentAt || now.getTime() - row.confirmSentAt.getTime() >= RESEND_MINUTES * 60_000;
}

/** Le lien de confirmation est-il encore valable ? Pur, pour les tests. */
export function isConfirmLinkValid(sentAt: Date | null, now: Date): boolean {
  return Boolean(sentAt) && now.getTime() - sentAt!.getTime() <= CONFIRM_DAYS * 86_400_000;
}

export const confirmUrl = (base: string, lang: Lang, t: string) =>
  `${base}/${lang}/newsletter/confirmer?token=${encodeURIComponent(t)}`;
export const unsubscribeUrl = (base: string, lang: Lang, t: string) =>
  `${base}/${lang}/newsletter/desinscription?t=${encodeURIComponent(t)}`;

/**
 * Enregistre une demande d'inscription et envoie le lien de confirmation si besoin.
 * Répond pareil que l'adresse soit connue ou non : l'appelant n'apprend rien sur la liste.
 */
export async function subscribe(opts: {
  email: string;
  lang: Lang;
  source: Source | null;
  baseUrl: string;
}): Promise<{ ok: boolean }> {
  const email = opts.email.trim().toLowerCase();
  const now = new Date();
  const existing = await prisma.newsletterSubscriber.findUnique({ where: { email } });
  if (!shouldSendConfirmation(existing, now)) return { ok: true };

  const t = token();
  const row = existing
    ? await prisma.newsletterSubscriber.update({
        where: { id: existing.id },
        data: { status: "pending", locale: opts.lang, confirmTokenHash: sha256(t), confirmSentAt: now, unsubscribedAt: null },
      })
    : await prisma.newsletterSubscriber.create({
        data: {
          email,
          locale: opts.lang,
          source: opts.source,
          confirmTokenHash: sha256(t),
          confirmSentAt: now,
          unsubToken: token(),
        },
      });

  const link = confirmUrl(opts.baseUrl, opts.lang, t);
  if (!isEmailConfigured()) {
    // En local sans service d'e-mail, le lien s'affiche dans le terminal du serveur.
    if (process.env.NODE_ENV !== "production") console.info(`[newsletter] lien de confirmation pour ${email} : ${link}`);
    return { ok: process.env.NODE_ENV !== "production" };
  }

  const en = opts.lang === "en";
  const sent = await sendLeadEmail({
    to: email,
    subject: en ? "Confirm your subscription to the OpenBaara newsletter" : "Confirmez votre inscription à la newsletter OpenBaara",
    html: `<p>${en ? "Hello," : "Bonjour,"}</p>
      <p>${en
        ? "You asked to receive the OpenBaara newsletter: new Journal articles and announcements of our next ventures. Click below to confirm."
        : "Vous avez demandé à recevoir la newsletter d'OpenBaara : les nouveaux articles du Journal et l'annonce des prochaines ventures. Cliquez ci-dessous pour confirmer."}</p>
      <p><a href="${escapeHtml(link)}">${en ? "Confirm my subscription" : "Confirmer mon inscription"}</a></p>
      <p>${en
        ? `The link is valid for ${CONFIRM_DAYS} days. If you did not ask for this, ignore this email: you will receive nothing else.`
        : `Le lien est valable ${CONFIRM_DAYS} jours. Si vous n'êtes pas à l'origine de cette demande, ignorez ce message : vous ne recevrez rien d'autre.`}</p>
      <p style="color:#666;font-size:12px"><a href="${escapeHtml(unsubscribeUrl(opts.baseUrl, opts.lang, row.unsubToken))}">${en ? "Unsubscribe" : "Se désinscrire"}</a></p>`,
  });
  // Envoi raté : on libère le délai d'attente pour qu'un nouvel essai reparte tout de suite.
  if (!sent.ok) await prisma.newsletterSubscriber.update({ where: { id: row.id }, data: { confirmSentAt: null } });
  return { ok: sent.ok };
}

/** Confirme l'inscription. Renvoie false si le lien est invalide ou expiré. */
export async function confirmSubscription(t: string): Promise<boolean> {
  if (!t) return false;
  const row = await prisma.newsletterSubscriber.findUnique({ where: { confirmTokenHash: sha256(t) } });
  if (!row || row.status !== "pending" || !isConfirmLinkValid(row.confirmSentAt, new Date())) return false;
  // Garde sur le jeton : deux clics simultanés ne confirment qu'une fois.
  const { count } = await prisma.newsletterSubscriber.updateMany({
    where: { id: row.id, confirmTokenHash: row.confirmTokenHash },
    data: { status: "confirmed", confirmedAt: new Date(), confirmTokenHash: null },
  });
  if (count !== 1) return false;
  await sendLeadEmail({
    subject: `[Newsletter] Inscription confirmée — ${row.email}`,
    replyTo: row.email,
    html: `<h2>Nouvelle inscription confirmée</h2>
      <p><strong>E-mail :</strong> ${escapeHtml(row.email)}</p>
      <p><strong>Langue :</strong> ${escapeHtml(row.locale)} · <strong>Origine :</strong> ${escapeHtml(row.source ?? "—")}</p>`,
  });
  return true;
}

/** Désinscrit l'adresse liée au jeton. Renvoie false si le jeton est inconnu. */
export async function unsubscribe(t: string): Promise<boolean> {
  if (!t) return false;
  const row = await prisma.newsletterSubscriber.findUnique({ where: { unsubToken: t } });
  if (!row) return false;
  if (row.status !== "unsubscribed") {
    await prisma.newsletterSubscriber.update({
      where: { id: row.id },
      data: { status: "unsubscribed", unsubscribedAt: new Date(), confirmTokenHash: null },
    });
  }
  return true;
}
