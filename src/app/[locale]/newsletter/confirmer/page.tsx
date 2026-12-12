import type { Metadata } from "next";
import { Link } from "@/i18n/routing";
import { langOf } from "@/components/site/lang";
import { confirmAction } from "../actions";

const COPY = {
  fr: {
    title: "Confirmer mon inscription",
    lead: "Un clic pour recevoir la newsletter d'OpenBaara : les nouveaux articles du Journal et l'annonce des prochaines ventures.",
    go: "Confirmer mon inscription",
    ok: "C'est confirmé. Vous recevrez nos prochains envois. Chaque e-mail contient un lien pour vous désinscrire.",
    invalide: "Ce lien n'est plus valable : il a déjà servi ou il a expiré. Vous pouvez vous inscrire à nouveau depuis la page d'accueil.",
    home: "Retour à l'accueil",
  },
  en: {
    title: "Confirm my subscription",
    lead: "One click to receive the OpenBaara newsletter: new Journal articles and announcements of our next ventures.",
    go: "Confirm my subscription",
    ok: "Confirmed. You'll receive our next emails. Each one has a link to unsubscribe.",
    invalide: "This link is no longer valid: it was already used or it has expired. You can sign up again from the home page.",
    home: "Back to the home page",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return { title: COPY[await langOf(params)].title, robots: { index: false } };
}

export default async function ConfirmPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ token?: string; statut?: string }>;
}) {
  const lang = await langOf(params);
  const c = COPY[lang];
  const { token = "", statut } = await searchParams;
  const done = statut === "ok" || statut === "invalide";

  return (
    <div className="wrap flex max-w-[560px] flex-col gap-6 pt-16 pb-28 md:pt-24">
      <h1 className="h1">{c.title}</h1>
      {done ? (
        <>
          <p role={statut === "ok" ? "status" : "alert"} className="notice body m-0">{statut === "ok" ? c.ok : c.invalide}</p>
          <Link href="/" className="link self-start">{c.home}</Link>
        </>
      ) : (
        <>
          <p className="lead">{c.lead}</p>
          <form action={confirmAction}>
            <input type="hidden" name="locale" value={lang} />
            <input type="hidden" name="token" value={token} />
            <button type="submit" className="btn btn-p btn-lg">{c.go}</button>
          </form>
        </>
      )}
    </div>
  );
}
