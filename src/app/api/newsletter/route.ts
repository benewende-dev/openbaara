import { NextResponse } from "next/server";
import { isEmailConfigured } from "@/lib/email";
import { rateLimit, clientKey } from "@/lib/rate-limit";
import { siteBaseUrl } from "@/lib/site-url";
import { sourceOf, subscribe, type Lang } from "@/lib/newsletter";

const MSG = {
  fr: {
    tooMany: "Trop de tentatives. Réessayez dans un instant.",
    invalid: "Requête invalide",
    required: "E-mail requis",
    badEmail: "Adresse e-mail invalide",
    notConfigured: "L'inscription n'est pas encore active. Écrivez-nous à contact@openbaara.com.",
    failed: "L'inscription a échoué. Réessayez plus tard.",
  },
  en: {
    tooMany: "Too many attempts. Try again in a moment.",
    invalid: "Invalid request",
    required: "Email required",
    badEmail: "Invalid email address",
    notConfigured: "Sign-up is not active yet. Write to us at contact@openbaara.com.",
    failed: "Sign-up failed. Please try again later.",
  },
};

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  let parsed = true;
  try {
    body = await request.json();
  } catch {
    parsed = false;
  }
  const lang: Lang = body.locale === "en" ? "en" : "fr";
  const m = MSG[lang];

  const rl = rateLimit(clientKey(request, "newsletter"), { limit: 5, windowMs: 60_000 });
  if (!rl.ok) {
    return NextResponse.json(
      { success: false, error: m.tooMany },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } }
    );
  }
  if (!parsed) return NextResponse.json({ success: false, error: m.invalid }, { status: 400 });

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email) return NextResponse.json({ success: false, error: m.required }, { status: 400 });
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ success: false, error: m.badEmail }, { status: 400 });
  }

  // En local sans clé, le lien de confirmation s'affiche dans le terminal du serveur.
  if (!isEmailConfigured() && process.env.NODE_ENV === "production") {
    return NextResponse.json({ success: false, error: m.notConfigured }, { status: 503 });
  }

  try {
    const res = await subscribe({ email, lang, source: sourceOf(body.source), baseUrl: siteBaseUrl(request) });
    if (!res.ok) return NextResponse.json({ success: false, error: m.failed }, { status: 502 });
  } catch (err) {
    console.error("Newsletter subscribe failed:", err);
    return NextResponse.json({ success: false, error: m.failed }, { status: 500 });
  }

  // Même réponse que l'adresse soit nouvelle, en attente ou déjà inscrite.
  return NextResponse.json({ success: true }, { status: 200 });
}
