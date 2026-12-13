import { PREVIEW } from "@/data/studio";

const TEXT = {
  fr: { tag: "Aperçu", body: "Le site d'OpenBaara est en cours de finalisation. Lancement officiel prochainement." },
  en: { tag: "Preview", body: "The OpenBaara website is being finalised. Official launch coming soon." },
};

/** Bandeau discret affiché tant que le site est en aperçu (voir PREVIEW). */
export function PreviewBanner({ locale }: { locale: string }) {
  if (!PREVIEW) return null;
  const t = TEXT[locale === "en" ? "en" : "fr"];
  return (
    <div role="note" className="border-b border-[var(--line)] bg-[var(--bg2)] px-4 py-2 text-center text-[13px] leading-snug text-[var(--muted)]">
      <span className="font-medium text-[var(--fg)]">{t.tag}</span>
      <span aria-hidden="true"> · </span>
      {t.body}
    </div>
  );
}
