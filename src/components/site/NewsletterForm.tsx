"use client";

import { useState } from "react";
import type { Lang } from "@/components/site/lang";

const COPY = {
  fr: {
    email: "Votre e-mail", ph: "vous@exemple.com", subscribe: "S'abonner", sending: "Envoi…",
    done: "Plus qu'une étape : ouvrez l'e-mail que nous venons de vous envoyer et confirmez votre inscription.",
    fallback: "L'inscription a échoué. Réessayez plus tard.",
  },
  en: {
    email: "Your email", ph: "you@example.com", subscribe: "Subscribe", sending: "Sending…",
    done: "One more step: open the email we just sent you and confirm your subscription.",
    fallback: "Sign-up failed. Please try again later.",
  },
};

/** Formulaire d'inscription à la newsletter, partagé par l'accueil et la page des ventures. */
export function NewsletterForm({ lang, source, id }: { lang: Lang; source: "accueil" | "ventures"; id: string }) {
  const c = COPY[lang];
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, locale: lang, source }),
    }).catch(() => null);
    const data = await res?.json().catch(() => null);
    if (res?.ok) return setState("done");
    setError(data?.error || c.fallback);
    setState("error");
  };

  if (state === "done") return <p role="status" className="body m-0 font-medium">{c.done}</p>;

  return (
    <form onSubmit={submit} className="flex flex-col gap-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={id} className="sr-only">{c.email}</label>
        <input id={id} className="inp sm:w-[260px]" type="email" required maxLength={200} autoComplete="email" placeholder={c.ph} value={email} onChange={(e) => setEmail(e.target.value)} />
        <button type="submit" className="btn btn-p h-11" disabled={state === "sending"}>{state === "sending" ? c.sending : c.subscribe}</button>
      </div>
      {state === "error" && <p role="alert" className="error">{error}</p>}
    </form>
  );
}
