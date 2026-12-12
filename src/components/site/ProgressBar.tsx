import { PROGRESS_DATE, STAGES, ventureAccent, ventureProgress, type Venture } from "@/data/ventures";
import { StageMeter } from "./StageMeter";

const COPY = {
  fr: {
    label: "Avancement",
    paused: "En pause",
    step: (n: number, total: number, name: string) => `Étape ${n} sur ${total} · ${name}`,
    milestones: (d: number, t: number) => `${d} jalon${d > 1 ? "s" : ""} sur ${t}`,
    plan: (p: number) => `${p} % de l'étape`,
    asOf: (d: string) => `Relu le ${d}`,
  },
  en: {
    label: "Progress",
    paused: "Paused",
    step: (n: number, total: number, name: string) => `Stage ${n} of ${total} · ${name}`,
    milestones: (d: number, t: number) => `${d} of ${t} milestone${t > 1 ? "s" : ""}`,
    plan: (p: number) => `${p}% of the stage`,
    asOf: (d: string) => `Reviewed ${d}`,
  },
};

/**
 * Avancement d'une venture : jauge en cinq étapes à la couleur de la marque,
 * l'étape et sa mesure en dessous ; la version détaillée ajoute la base de la mesure.
 * Dans un tableau qui a déjà sa colonne « Stade », `compact` ne garde que la mesure.
 */
export function ProgressBar({ venture, lang, detailed = false, compact = false }: { venture: Venture; lang: "fr" | "en"; detailed?: boolean; compact?: boolean }) {
  const c = COPY[lang];
  const p = ventureProgress(venture);
  const date = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "fr-FR", { dateStyle: "long", timeZone: "UTC" }).format(PROGRESS_DATE);
  const measure = p.measured === "plan" ? c.plan(Math.round(p.within * 100)) : c.milestones(p.done, p.total);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3 small">
        <span className="muted">
          {c.label}
          {venture.paused && <span className="ml-2 rounded border border-[var(--line2)] px-1.5 py-px text-[12px] text-[var(--fg)]">{c.paused}</span>}
        </span>
        <span className="num font-semibold">{p.pct} %</span>
      </div>
      <StageMeter
        name={venture.name}
        stageIdx={venture.stageIdx}
        within={p.within}
        pct={p.pct}
        accent={ventureAccent(venture)}
        paused={Boolean(venture.paused)}
        lang={lang}
        size={detailed ? "md" : "sm"}
      />
      <span className="text-[13px] leading-snug muted">
        {compact ? measure : <>{c.step(venture.stageIdx + 1, STAGES.length, STAGES[venture.stageIdx][lang])} · {measure}</>}
      </span>
      {detailed && (
        <p className="small muted m-0">
          {venture.progress.basis[lang]} {c.asOf(date)}.
        </p>
      )}
    </div>
  );
}
