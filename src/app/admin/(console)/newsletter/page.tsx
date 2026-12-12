import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/admin/auth";
import { fmtDateTime } from "../../_components/format";

export const metadata = { title: "Newsletter" };

const STATUS = { pending: "En attente de confirmation", confirmed: "Confirmé", unsubscribed: "Désinscrit" } as const;
const SOURCE: Record<string, string> = { accueil: "Accueil", ventures: "Page des ventures", cv: "Générateur de CV" };

export default async function NewsletterPage() {
  await requireAdmin();
  const [counts, rows] = await Promise.all([
    prisma.newsletterSubscriber.groupBy({ by: ["status"], _count: true }),
    prisma.newsletterSubscriber.findMany({ orderBy: { createdAt: "desc" }, take: 500 }),
  ]);
  const n = (s: keyof typeof STATUS) => counts.find((c) => c.status === s)?._count ?? 0;

  return (
    <>
      <div className="head">
        <div>
          <h1>Newsletter</h1>
          <p className="muted" style={{ margin: "4px 0 0" }}>Seules les adresses confirmées reçoivent les envois. L&apos;export contient le lien de désinscription de chacune.</p>
        </div>
        <a className="btn" href="/admin/newsletter/export" download>Exporter les confirmés (CSV)</a>
      </div>
      <div className="grid4" style={{ marginBottom: 24 }}>
        <div className="card kpi"><span className="muted small">Confirmés</span><div className="v num">{n("confirmed")}</div></div>
        <div className="card kpi"><span className="muted small">En attente</span><div className="v num">{n("pending")}</div></div>
        <div className="card kpi"><span className="muted small">Désinscrits</span><div className="v num">{n("unsubscribed")}</div></div>
      </div>
      {rows.length ? (
        <table className="t">
          <thead><tr><th>E-mail</th><th>État</th><th>Langue</th><th>Origine</th><th>Inscrit le</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.email}</td>
                <td>{STATUS[r.status]}</td>
                <td className="small">{r.locale.toUpperCase()}</td>
                <td className="small">{r.source ? SOURCE[r.source] ?? r.source : "—"}</td>
                <td className="small muted" style={{ whiteSpace: "nowrap" }}>{fmtDateTime(r.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <div className="card empty">Aucune inscription pour l&apos;instant.</div>}
    </>
  );
}
