import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin/auth";
import { csvRow } from "@/lib/csv";

// Export des inscrits confirmés, pour un envoi depuis un outil d'e-mailing.
export async function GET() {
  await requireAdmin(["owner", "editor"]);
  const rows = await prisma.newsletterSubscriber.findMany({ where: { status: "confirmed" }, orderBy: { confirmedAt: "asc" } });
  const lines = [
    csvRow(["email", "langue", "origine", "confirme_le", "lien_desinscription"]),
    ...rows.map((r) => {
      const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://openbaara.com").replace(/\/$/, "");
      const lang = r.locale === "en" ? "en" : "fr";
      return csvRow([r.email, lang, r.source ?? "", r.confirmedAt?.toISOString() ?? "", `${base}/${lang}/newsletter/desinscription?t=${encodeURIComponent(r.unsubToken)}`]);
    }),
  ];
  const day = new Date().toISOString().slice(0, 10);
  return new Response("﻿" + lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="newsletter-openbaara-${day}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
