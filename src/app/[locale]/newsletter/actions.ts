"use server";

// Le jeton n'est utilisé qu'au clic sur le bouton de la page, jamais à la simple visite du lien.

import { redirect } from "next/navigation";
import { confirmSubscription, unsubscribe } from "@/lib/newsletter";

const lang = (v: FormDataEntryValue | null) => (v === "en" ? "en" : "fr");

export async function confirmAction(form: FormData): Promise<void> {
  const locale = lang(form.get("locale"));
  const ok = await confirmSubscription(String(form.get("token") ?? ""));
  redirect(`/${locale}/newsletter/confirmer?statut=${ok ? "ok" : "invalide"}`);
}

export async function unsubscribeAction(form: FormData): Promise<void> {
  const locale = lang(form.get("locale"));
  const ok = await unsubscribe(String(form.get("t") ?? ""));
  redirect(`/${locale}/newsletter/desinscription?statut=${ok ? "ok" : "invalide"}`);
}
