"use client";
import { useEffect } from "react";

/**
 * Halo qui suit le pointeur sur les cartes (.offer) et légère inclinaison.
 * Ne fait rien au toucher ni quand l'utilisateur a réduit les animations.
 */
export function PointerGlow() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return;
    let card: HTMLElement | null = null;
    const reset = (el: HTMLElement) => { el.style.removeProperty("--rx"); el.style.removeProperty("--ry"); el.classList.remove("lit"); };
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(".offer") ?? null;
      if (card && card !== el) reset(card);
      card = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.style.setProperty("--rx", `${(0.5 - y) * 3}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 4}deg`);
      el.classList.add("lit");
    };
    const leave = () => { if (card) reset(card); card = null; };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { document.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, []);
  return null;
}
