"use client";
import { useCallback, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link } from "@/i18n/routing";
import { StageMeter } from "./StageMeter";

export type SpotItem = {
  slug: string;
  name: string;
  sector: string;
  line: string;
  stage: string;
  pct: number;
  stageIdx: number;
  within: number;
  accent: string;
  paused: boolean;
  cover: ReactNode;
};

const COPY = {
  fr: { prev: "Venture précédente", next: "Venture suivante", open: (n: string) => `Découvrir ${n}`, label: "Les ventures du studio" },
  en: { prev: "Previous venture", next: "Next venture", open: (n: string) => `Discover ${n}`, label: "The studio's ventures" },
};

/**
 * Carrousel « projecteur » : la venture active est grande au centre, ses voisines plus petites
 * et estompées. Flèches, noms cliquables, glisser au doigt ou à la souris, flèches du clavier.
 */
export function VentureSpotlight({ items, lang }: { items: SpotItem[]; lang: "fr" | "en" }) {
  const c = COPY[lang];
  const [active, setActive] = useState(0);
  const drag = useRef<{ x: number; moved: boolean } | null>(null);
  const n = items.length;
  const go = useCallback((i: number) => setActive(((i % n) + n) % n), [n]);
  const cur = items[active];

  return (
    <section className="spot" aria-roledescription="carousel" aria-label={c.label}>
      <div
        className="spot-stage"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); }
        }}
        onPointerDown={(e) => { drag.current = { x: e.clientX, moved: false }; }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || d.moved) return;
          const dx = e.clientX - d.x;
          if (Math.abs(dx) > 50) { d.moved = true; go(active + (dx < 0 ? 1 : -1)); }
        }}
        onPointerUp={() => { setTimeout(() => { drag.current = null; }, 0); }}
        onPointerCancel={() => { drag.current = null; }}
        // Relâché hors de la scène : pointerup n'arrive jamais ici, on oublie le glisser en sortant.
        onPointerLeave={() => { drag.current = null; }}
      >
        {items.map((v, i) => {
          let d = i - active;
          if (d > n / 2) d -= n;
          if (d < -n / 2) d += n;
          const ad = Math.abs(d);
          const style = {
            "--d": d,
            "--ad": ad,
            zIndex: 10 - ad,
            opacity: ad > 2 ? 0 : 1,
            pointerEvents: ad > 2 ? "none" : undefined,
          } as CSSProperties;
          const inner = (
            <>
              <span className="spot-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {v.cover}
            </>
          );
          return d === 0 ? (
            <Link
              key={v.slug}
              href={`/ventures/${v.slug}`}
              className="spot-card is-active"
              style={style}
              aria-label={c.open(v.name)}
              draggable={false}
              onClick={(e) => { if (drag.current?.moved) e.preventDefault(); }}
            >
              {inner}
            </Link>
          ) : (
            <button
              key={v.slug}
              type="button"
              className="spot-card"
              style={style}
              tabIndex={-1}
              aria-hidden="true"
              aria-label={v.name}
              onClick={() => { if (!drag.current?.moved) go(i); }}
            >
              {inner}
            </button>
          );
        })}
      </div>

      <div className="spot-info" aria-live="polite">
        <div key={cur.slug} className="spot-text">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="spot-name">{cur.name}</h3>
            <span className="num font-semibold">{cur.pct} %</span>
          </div>
          <p className="tag">{cur.sector} · {cur.stage}</p>
          <StageMeter name={cur.name} stageIdx={cur.stageIdx} within={cur.within} pct={cur.pct} accent={cur.accent} paused={cur.paused} lang={lang} />
          <p className="body">{cur.line}</p>
          <Link href={`/ventures/${cur.slug}`} className="btn btn-p self-start">{c.open(cur.name)}</Link>
        </div>
      </div>

      <div className="spot-nav">
        <button type="button" className="spot-arrow" onClick={() => go(active - 1)} aria-label={c.prev}>←</button>
        <div className="spot-names">
          {items.map((v, i) => (
            <button key={v.slug} type="button" aria-pressed={i === active} className={i === active ? "on" : ""} onClick={() => go(i)}>
              {v.name}
            </button>
          ))}
        </div>
        <button type="button" className="spot-arrow" onClick={() => go(active + 1)} aria-label={c.next}>→</button>
      </div>
    </section>
  );
}
