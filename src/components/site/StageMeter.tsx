import type { CSSProperties } from "react";

const STAGES = {
  fr: ["Conception", "Construction", "Pilote", "Lancement", "Expansion"],
  en: ["Design", "Build", "Pilot", "Launch", "Expansion"],
};

/**
 * Jauge en cinq segments, un par étape : les étapes franchies sont pleines,
 * l'étape en cours se remplit de sa part réalisée, les suivantes restent vides.
 * Sans état ni effet : utilisable côté serveur comme dans le carrousel.
 */
export function StageMeter({
  name,
  stageIdx,
  within,
  pct,
  accent,
  paused = false,
  lang,
  size = "md",
}: {
  name: string;
  stageIdx: number;
  within: number;
  pct: number;
  accent: string;
  paused?: boolean;
  lang: "fr" | "en";
  size?: "sm" | "md";
}) {
  const labels = STAGES[lang];
  return (
    <div
      className={`meter meter-${size}${paused ? " paused" : ""}`}
      role="progressbar"
      aria-label={`${name} : ${labels[stageIdx]}, ${pct} %`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      style={{ "--accent": paused ? "var(--muted)" : accent } as CSSProperties}
    >
      {labels.map((label, i) => {
        const fill = i < stageIdx ? 1 : i === stageIdx ? within : 0;
        return (
          <span key={label} className={i === stageIdx ? "seg now" : "seg"} title={label}>
            <i style={{ "--f": fill, animationDelay: `${i * 0.12}s` } as CSSProperties} />
          </span>
        );
      })}
    </div>
  );
}
