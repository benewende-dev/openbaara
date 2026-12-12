import type { Metadata } from "next";
import { Link } from "@/i18n/routing";
import { langOf } from "@/components/site/lang";
import { unsubscribeAction } from "../actions";

const COPY = {
  fr: {
    title: "Se désinscrire",
    lead: "Un clic pour ne plus recevoir la newsletter d'OpenBaara.",
    go: "Me désinscrire",
    ok: "C'est fait : vous ne recevrez plus la newsletter. Vous pouvez vous réinscrire à tout moment depuis la page d'accueil.",
    invalide: "Ce lien de désinscription n'est pas reconnu. Écrivez-nous à contact@openbaara.com et nous retirerons votre adresse.",
    home: "Retour à l'accueil",
  },
  en: {
    title: "Unsubscribe",
    lead: "One click to stop receiving the OpenBaara newsletter.",
    go: "Unsubscribe me",
    ok: "Done: you will no longer receive the newsletter. You can sign up again at any time from the home page.",
    invalide: "This unsubscribe link is not recognised. Write to us at contact@openbaara.com and we will remove your address.",
    home: "Back to the home page",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return { title: COPY[await langOf(params)].title, robots: { index: false } };
}

export default async function UnsubscribePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ t?: string; statut?: string }>;
}) {
  const lang = await langOf(params);
  const c = COPY[lang];
  const { t = "", statut } = await searchParams;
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
          <form action={unsubscribeAction}>
            <input type="hidden" name="locale" value={lang} />
            <input type="hidden" name="t" value={t} />
            <button type="submit" className="btn btn-p btn-lg">{c.go}</button>
          </form>
        </>
      )}
    </div>
  );
}
