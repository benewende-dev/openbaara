import { PREVIEW } from "@/data/studio";

const TEXT = {
  fr: { tag: "Aperçu", body: "Le site d'OpenBaara est en cours de finalisation. Lancement officiel prochainement." },
  en: { tag: "Preview", body: "The OpenBaara website is being finalised. Official launch coming soon." },
};

/** Bandeau bien visible affiché tant que le site est en aperçu (voir PREVIEW). */
export function PreviewBanner({ locale }: { locale: string }) {
  if (!PREVIEW) return null;
  const t = TEXT[locale === "en" ? "en" : "fr"];
  return (
    <div role="note" className="bg-[#F5B000] px-4 py-2.5 text-center text-[14px] font-medium leading-snug text-[#121214]">
      <span className="font-semibold uppercase tracking-wide">{t.tag}</span>
      <span aria-hidden="true"> · </span>
      {t.body}
    </div>
  );
}
