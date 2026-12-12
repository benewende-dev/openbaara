import { signedEmbedUrl } from "@/lib/courses/video";
import type { Venture } from "@/data/ventures";
import { Poster } from "./Poster";

/**
 * Couverture d'une venture dans une carte : son film en boucle, muet, quand il existe ;
 * sinon sa couleur et son nom, sans autre image. La carte reste cliquable par-dessus.
 */
export function VentureCover({ venture, ratio, size }: { venture: Venture; ratio: string; size: "sm" | "md" | "lg" }) {
  const url = venture.film ? signedEmbedUrl(venture.film, 12 * 3600) : null;
  if (!url) return <Poster color={venture.color} name={venture.name} ratio={ratio} size={size} />;
  const loop = url.replace("preload=false", "preload=true") + "&autoplay=true&loop=true&muted=true&responsive=true";
  return (
    <span className="poster" style={{ aspectRatio: ratio }} aria-hidden="true">
      <iframe
        src={loop}
        title=""
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 h-full w-full border-0"
        loading="lazy"
        allow="autoplay; encrypted-media"
      />
    </span>
  );
}
