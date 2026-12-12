import { describe, expect, it } from "vitest";
import { ventureMissing, ventureProgress, ventureToday, ventures } from "./ventures";

describe("avancement des ventures", () => {
  it("chaque venture a au moins un jalon pour mesurer son étape", () => {
    for (const v of ventures) expect(v.status.some((l) => l.step), v.slug).toBe(true);
  });

  it("une même ligne n'apparaît jamais deux fois", () => {
    for (const v of ventures) {
      const fr = v.status.map((l) => l.t.fr);
      expect(new Set(fr).size, v.slug).toBe(fr.length);
    }
  });

  it("les deux colonnes de la fiche viennent de la même liste que la jauge", () => {
    for (const v of ventures) {
      const p = ventureProgress(v);
      expect(ventureToday(v).length + ventureMissing(v).length, v.slug).toBe(v.status.length);
      expect(p.done, v.slug).toBeLessThanOrEqual(ventureToday(v).length);
      expect(p.pct, v.slug).toBeGreaterThanOrEqual(v.stageIdx * 20);
      expect(p.pct, v.slug).toBeLessThanOrEqual((v.stageIdx + 1) * 20);
    }
  });
});
