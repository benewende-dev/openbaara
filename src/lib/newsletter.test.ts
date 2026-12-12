// Règles de la double confirmation, puis parcours complet sur une vraie base de test
// (inscription, confirmation, désinscription). Le parcours se lance avec TEST_DATABASE_URL.

import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";

const url = process.env.TEST_DATABASE_URL;
if (url) process.env.DATABASE_URL = url;
process.env.RESEND_API_KEY = "test";

vi.mock("server-only", () => ({}));
const sent: { to?: string; subject: string; html: string }[] = [];
vi.mock("@/lib/email", async (orig) => ({
  ...(await orig<typeof import("@/lib/email")>()),
  sendLeadEmail: async (m: { to?: string; subject: string; html: string }) => (sent.push(m), { ok: true }),
}));

const nl = await import("./newsletter");
const { csvCell } = await import("./csv");

const now = new Date("2026-12-12T12:00:00Z");
const ago = (ms: number) => new Date(now.getTime() - ms);

describe("règles", () => {
  it("n'envoie pas de lien à une adresse déjà confirmée", () => {
    expect(nl.shouldSendConfirmation({ status: "confirmed", confirmSentAt: ago(86_400_000) }, now)).toBe(false);
  });
  it("attend avant de renvoyer un lien à une adresse en attente", () => {
    expect(nl.shouldSendConfirmation({ status: "pending", confirmSentAt: ago(30_000) }, now)).toBe(false);
    expect(nl.shouldSendConfirmation({ status: "pending", confirmSentAt: ago(nl.RESEND_MINUTES * 60_000) }, now)).toBe(true);
  });
  it("renvoie un lien à une nouvelle adresse ou à une adresse désinscrite", () => {
    expect(nl.shouldSendConfirmation(null, now)).toBe(true);
    expect(nl.shouldSendConfirmation({ status: "unsubscribed", confirmSentAt: ago(1000) }, now)).toBe(true);
  });
  it("le lien de confirmation expire", () => {
    expect(nl.isConfirmLinkValid(ago(nl.CONFIRM_DAYS * 86_400_000 - 1), now)).toBe(true);
    expect(nl.isConfirmLinkValid(ago(nl.CONFIRM_DAYS * 86_400_000 + 1), now)).toBe(false);
    expect(nl.isConfirmLinkValid(null, now)).toBe(false);
  });
  it("n'accepte que les origines connues", () => {
    expect(nl.sourceOf("accueil")).toBe("accueil");
    expect(nl.sourceOf("ailleurs")).toBeNull();
  });
  it("neutralise les formules dans l'export CSV", () => {
    expect(csvCell("=HYPERLINK(1)@x.io")).toBe("'=HYPERLINK(1)@x.io");
    expect(csvCell('a"b,c')).toBe('"a""b,c"');
  });
});

describe.skipIf(!url)("parcours complet", async () => {
  const { prisma } = await import("@/lib/db");
  const base = "https://openbaara.test";
  const tokenFrom = (html: string, re: RegExp) => decodeURIComponent(html.match(re)![1]);

  beforeEach(async () => {
    sent.length = 0;
    await prisma.$executeRawUnsafe("TRUNCATE newsletter_subscribers");
  });
  afterAll(() => prisma.$disconnect());

  it("inscrit, confirme une seule fois, puis désinscrit", async () => {
    await nl.subscribe({ email: " Ada@Exemple.com ", lang: "fr", source: "accueil", baseUrl: base });
    const row = await prisma.newsletterSubscriber.findUniqueOrThrow({ where: { email: "ada@exemple.com" } });
    expect(row.status).toBe("pending");
    expect(sent).toHaveLength(1);
    expect(sent[0].to).toBe("ada@exemple.com");

    const confirm = tokenFrom(sent[0].html, /confirmer\?token=([^"&]+)/);
    expect(row.confirmTokenHash).not.toBe(confirm); // seule l'empreinte est gardée
    expect(await nl.confirmSubscription(confirm)).toBe(true);
    expect(await nl.confirmSubscription(confirm)).toBe(false);
    expect((await prisma.newsletterSubscriber.findUniqueOrThrow({ where: { id: row.id } })).status).toBe("confirmed");

    // Une nouvelle demande pour une adresse confirmée n'envoie rien.
    sent.length = 0;
    await nl.subscribe({ email: "ada@exemple.com", lang: "fr", source: "accueil", baseUrl: base });
    expect(sent).toHaveLength(0);

    expect(await nl.unsubscribe(row.unsubToken)).toBe(true);
    expect((await prisma.newsletterSubscriber.findUniqueOrThrow({ where: { id: row.id } })).status).toBe("unsubscribed");
    expect(await nl.unsubscribe("inconnu")).toBe(false);
  });

  it("refuse un lien de confirmation expiré", async () => {
    await nl.subscribe({ email: "bo@exemple.com", lang: "en", source: null, baseUrl: base });
    const confirm = tokenFrom(sent[0].html, /confirmer\?token=([^"&]+)/);
    await prisma.newsletterSubscriber.update({
      where: { email: "bo@exemple.com" },
      data: { confirmSentAt: new Date(Date.now() - (nl.CONFIRM_DAYS + 1) * 86_400_000) },
    });
    expect(await nl.confirmSubscription(confirm)).toBe(false);
  });

  it("le lien de désinscription du premier e-mail fonctionne", async () => {
    await nl.subscribe({ email: "cy@exemple.com", lang: "fr", source: "cv", baseUrl: base });
    const unsub = tokenFrom(sent[0].html, /desinscription\?t=([^"&]+)/);
    expect(await nl.unsubscribe(unsub)).toBe(true);
  });
});
