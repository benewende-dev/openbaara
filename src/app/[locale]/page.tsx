import { Fragment, type CSSProperties } from "react";
import { Link } from "@/i18n/routing";
import { STAGES, ventureAccent, ventureProgress, ventures } from "@/data/ventures";
import { BRICKS, REGION_COUNTRIES } from "@/data/studio";
import { listPublished, localize } from "@/lib/journal/articles";
import { CATEGORIES as JOURNAL_CATEGORIES } from "@/lib/journal/format";
import { Arrow } from "@/components/site/Arrow";
import { Poster } from "@/components/site/Poster";
import { VentureCover } from "@/components/site/VentureCover";
import { CountUp } from "@/components/site/CountUp";
import { PointerGlow } from "@/components/site/PointerGlow";
import { VentureSpotlight } from "@/components/site/VentureSpotlight";
import { NewsletterForm } from "@/components/site/NewsletterForm";
import { langOf } from "@/components/site/lang";

const COPY = {
  fr: {
    title: "Nous bâtissons les entreprises technologiques de l'Afrique de l'Ouest.",
    lead: "OpenBaara est un studio de ventures basé à Abidjan. Nous partons des problèmes concrets de la région, concevons les produits qui les résolvent et bâtissons autour d'eux des entreprises durables, prêtes à franchir les frontières.",
    seeVentures: "Voir les ventures",
    invest: "Investir dans le studio",
    conviction: "Les entreprises qui serviront l'Afrique de l'Ouest de demain peuvent être conçues ici, par ceux qui en connaissent les usages.",
    convictionP: [
      "Plus de quatre cents millions de personnes vivent en Afrique de l'Ouest. Elles paient sur leur téléphone, travaillent sur WhatsApp et attendent des services numériques à la hauteur de leur quotidien. Beaucoup de ces services restent à construire.",
      "Nous ne cherchons pas à importer des modèles conçus ailleurs. Chaque venture naît d'un problème observé sur le terrain, avec des clients réels, puis s'appuie sur des fondations techniques partagées pour aller vite sans sacrifier la qualité.",
      "Notre ambition est de créer, depuis Abidjan, des entreprises qui deviennent des références dans leur marché, puis dans le reste du continent et auprès de la diaspora.",
    ],
    vision: "Notre vision",
    portfolio: "Portefeuille",
    portfolioP: (n: number, sectors: string) => `${n} ventures, de la conception à la bêta publique, dans ${sectors}. Le portefeuille s'agrandit à chaque problème que nous choisissons de résoudre.`,
    sectors: "l'IA, la finance, la mobilité, la logistique, la mode et la création",
    all: (n: number) => `Les ${n} ventures`,
    bricksTitle: "Un studio, des briques partagées.",
    bricksP: "Chaque venture repose sur les mêmes fondations, construites une fois et améliorées par toutes. Une amélioration des paiements dans Sahely profite le jour même à ColisGo ; un agent éprouvé dans Djazzi sert ensuite Djazzi Entreprise. C'est ce qui permet à une équipe resserrée de mener plusieurs entreprises solides de front.",
    method: "Notre méthode",
    investTitle: "Investir dans le studio ou dans une venture.",
    investP: "Deux façons d'investir : dans le studio, pour une exposition à tout le portefeuille, ou dans la venture de votre choix. Dossier investisseur sur demande et premier échange de 30 minutes avec le fondateur, à Abidjan ou en visio.",
    meet: "Demander un rendez-vous",
    investorSpace: "L'espace investisseurs",
    academy: "Des formations à l'IA appliquée et au produit, enseignées par l'équipe qui construit les ventures, à partir de cas réels.",
    services: "Sites, boutiques en ligne, applications et agents IA, construits pour vous par l'équipe du studio.",
    convictionLabel: "Notre conviction",
    bricksLabel: "Méthode",
    offersLabel: "Pour vous",
    nlLabel: "Newsletter",
    nlTitle: "Suivez la construction du studio.",
    nlP: "Les nouveaux articles du Journal et l'annonce des prochaines ventures, directement dans votre boîte. Une confirmation par e-mail à l'inscription, une désinscription en un clic.",
    statVentures: "ventures dans le portefeuille",
    statRegion: "pays, une même monnaie : un seul marché régional",
    stagesLabel: "Étapes",
    stagesTitle: "Du problème au marché.",
    stagesP: "Chaque venture franchit cinq étapes et ne passe à la suivante qu'une fois les critères de la précédente atteints. Voici où en est le portefeuille aujourd'hui.",
    stageEmpty: "Prochaine étape",
    journalLabel: "Journal",
    journalTitle: "Ce que nous apprenons en construisant.",
    journalAll: "Tout le journal",
    read: "Lire",
    statBricks: "briques techniques partagées",
    academyTags: ["IA appliquée", "Produit", "Cas réels"],
    servicesTags: ["Sites", "Boutiques en ligne", "Applications", "Agents IA"],
  },
  en: {
    title: "We build West Africa's technology companies.",
    lead: "OpenBaara is a venture studio based in Abidjan. We start from the region's concrete problems, design the products that solve them and build lasting companies around them, ready to cross borders.",
    seeVentures: "See the ventures",
    invest: "Invest in the studio",
    conviction: "The companies that will serve tomorrow's West Africa can be designed here, by people who know how it lives.",
    convictionP: [
      "More than four hundred million people live in West Africa. They pay on their phones, work on WhatsApp and expect digital services that match their daily lives. Many of those services are still to be built.",
      "We don't set out to import models designed elsewhere. Each venture starts from a problem observed on the ground, with real customers, then builds on shared technical foundations to move fast without sacrificing quality.",
      "Our ambition is to create, from Abidjan, companies that become references in their market, then across the continent and among the diaspora.",
    ],
    vision: "Our vision",
    portfolio: "Portfolio",
    portfolioP: (n: number, sectors: string) => `${n} ventures, from design to public beta, in ${sectors}. The portfolio grows with every problem we choose to solve.`,
    sectors: "AI, finance, mobility, logistics, fashion and creation",
    all: (n: number) => `All ${n} ventures`,
    bricksTitle: "One studio, shared building blocks.",
    bricksP: "Every venture rests on the same foundations, built once and improved by all. A payments improvement in Sahely benefits ColisGo the same day; an agent proven in Djazzi then serves Djazzi Enterprise. That is what lets a tight team run several solid companies at once.",
    method: "Our method",
    investTitle: "Invest in the studio or in a venture.",
    investP: "Two ways to invest: in the studio, for exposure to the whole portfolio, or in the venture of your choice. Investor pack on request and a first 30-minute conversation with the founder, in Abidjan or by video.",
    meet: "Request a meeting",
    investorSpace: "The investor space",
    academy: "Training in applied AI and product, taught by the team that builds the ventures, based on real cases.",
    services: "Websites, online stores, apps and AI agents, built for you by the studio team.",
    convictionLabel: "Our conviction",
    bricksLabel: "Method",
    offersLabel: "For you",
    nlLabel: "Newsletter",
    nlTitle: "Follow the studio as it builds.",
    nlP: "New Journal articles and announcements of our next ventures, straight to your inbox. One confirmation email when you sign up, one click to unsubscribe.",
    statVentures: "ventures in the portfolio",
    statRegion: "countries, one shared currency: a single regional market",
    stagesLabel: "Stages",
    stagesTitle: "From problem to market.",
    stagesP: "Every venture goes through five stages and only moves on once the criteria of the previous one are met. Here is where the portfolio stands today.",
    stageEmpty: "Next stage",
    journalLabel: "Journal",
    journalTitle: "What we learn as we build.",
    journalAll: "The whole journal",
    read: "Read",
    statBricks: "shared technical building blocks",
    academyTags: ["Applied AI", "Product", "Real cases"],
    servicesTags: ["Websites", "Online stores", "Apps", "AI agents"],
  },
};

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const lang = await langOf(params);
  const c = COPY[lang];
  const furthest = Math.max(...ventures.map((v) => v.stageIdx));
  const latest = await listPublished()
    .then((all) => all.slice(0, 3).map((a) => localize(a, lang)))
    .catch(() => []);
  const date = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : "fr-FR", { dateStyle: "long", timeZone: "Africa/Abidjan" });
  const byStage = STAGES.map((st, idx) => ({ label: st[lang], n: ventures.filter((v) => v.stageIdx === idx).length })).filter((x) => x.n > 0);
  const stagesLine = byStage
    .slice()
    .reverse()
    .map((x) => `${x.n} ${lang === "fr" ? "en" : "in"} ${x.label.toLowerCase()}`)
    .join(" · ");

  return (
    <>
      <PointerGlow />
      <section className="wrap pt-16 md:pt-[104px] pb-12 md:pb-16 flex flex-col gap-12 md:gap-16">
        <div className="g-hero">
          <h1 className="h1 h1-xl words">
            {c.title.split(" ").map((w, n) => (
              <Fragment key={n}><span className="w"><span style={{ animationDelay: `${0.05 + n * 0.045}s` }}>{w}</span></span>{" "}</Fragment>
            ))}
          </h1>
          <div className="fade f3 flex flex-col gap-7 pb-2">
            <p className="lead">{c.lead}</p>
            <div className="flex flex-wrap items-center gap-5">
              <Link href="/ventures" className="btn btn-p btn-lg">{c.seeVentures}</Link>
              <Link href="/investisseurs" className="link">{c.invest} <Arrow /></Link>
            </div>
          </div>
        </div>
        <div className="stats fade f4">
          <div><CountUp value={ventures.length} /><span className="k">{c.statVentures}</span></div>
          <div><CountUp value={byStage.length} /><span className="k">{stagesLine}</span></div>
          <div><CountUp value={REGION_COUNTRIES} /><span className="k">{c.statRegion}</span></div>
          <div><CountUp value={BRICKS.length} /><span className="k">{c.statBricks}</span></div>
        </div>
      </section>

      <section className="wrap sec pt-8 md:pt-16 g-2 items-start">
        <div data-reveal className="flex flex-col gap-6">
          <p className="eyebrow">{c.convictionLabel}</p>
          <p className="statement-xl font-semibold" style={{ textWrap: "balance" }}>{c.conviction}</p>
        </div>
        <div data-reveal className="flex flex-col gap-5 md:pt-10">
          <p className="lead">{c.convictionP[0]}</p>
          <p className="body">{c.convictionP[1]}</p>
          <p className="body">{c.convictionP[2]}</p>
          <Link href="/societe#vision" className="link self-start">{c.vision} <Arrow /></Link>
        </div>
      </section>

      <section className="wrap sec flex flex-col gap-10">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <p className="eyebrow">{c.portfolio}</p>
            <h2 className="h2">{c.all(ventures.length)}</h2>
            <p className="body">{c.portfolioP(ventures.length, c.sectors)}</p>
          </div>
          <Link href="/ventures" className="link">{c.seeVentures} <Arrow /></Link>
        </div>
        <div data-reveal>
          <VentureSpotlight
            lang={lang}
            items={ventures.map((v) => ({
              slug: v.slug,
              name: v.name,
              sector: v.sector[lang],
              line: v.line[lang],
              stage: v.stage[lang],
              pct: ventureProgress(v).pct,
              stageIdx: v.stageIdx,
              within: ventureProgress(v).within,
              accent: ventureAccent(v),
              paused: Boolean(v.paused),
              cover: <VentureCover venture={v} ratio="4/5" size="md" />,
            }))}
          />
        </div>
      </section>

      <section className="wrap sec sec-top flex flex-col gap-10">
        <div data-reveal className="flex max-w-[760px] flex-col gap-4">
          <p className="eyebrow">{c.stagesLabel}</p>
          <h2 className="h2">{c.stagesTitle}</h2>
          <p className="body">{c.stagesP}</p>
        </div>
        <ol className="steps" style={{ "--reach": (furthest + 0.5) / STAGES.length } as CSSProperties}>
          {STAGES.map((st, idx) => {
            const here = ventures.filter((v) => v.stageIdx === idx);
            return (
              <li key={st.fr} data-reveal className={idx <= furthest ? "on" : undefined}>
                <span className="mono muted">{String(idx + 1).padStart(2, "0")}</span>
                <span className="h3">{st[lang]}</span>
                {here.length > 0 ? (
                  <ul>
                    {here.map((v) => (
                      <li key={v.slug}><Link href={`/ventures/${v.slug}`}>{v.name}</Link></li>
                    ))}
                  </ul>
                ) : (
                  <span className="small muted">{c.stageEmpty}</span>
                )}
              </li>
            );
          })}
        </ol>
      </section>

      <section className="band">
        <div className="wrap g-2 py-20 md:py-28">
          <div data-reveal className="flex flex-col gap-6">
            <p className="eyebrow">{c.bricksLabel}</p>
            <h2 className="h2">{c.bricksTitle}</h2>
            <p className="lead">{c.bricksP}</p>
            <Link href="/societe#methode" className="link self-start">{c.method} <Arrow /></Link>
          </div>
          <dl className="g-dl content-start">
            {BRICKS.map((b, n) => (
              <div key={b.t.fr} data-reveal className="flex flex-col gap-2 border-t border-[var(--line2)] pt-4">
                <span className="mono muted">{String(n + 1).padStart(2, "0")}</span>
                <dt className="font-semibold text-[17px]">{b.t[lang]}</dt>
                <dd className="body small m-0">{b.d[lang]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="wrap sec sec-top">
        <div data-reveal className="panel g-cta p-8 md:p-14">
          <div className="flex flex-col gap-4">
            <h2 className="h2">{c.investTitle}</h2>
            <p className="body">{c.investP}</p>
          </div>
          <div className="flex flex-col items-start gap-3">
            <Link href="/investisseurs#rdv" className="btn btn-p btn-lg">{c.meet}</Link>
            <Link href="/investisseurs" className="link">{c.investorSpace} <Arrow /></Link>
          </div>
        </div>
      </section>

      {latest.length > 0 && (
        <section className="wrap sec flex flex-col gap-10">
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-4">
              <p className="eyebrow">{c.journalLabel}</p>
              <h2 className="h2">{c.journalTitle}</h2>
            </div>
            <Link href="/journal" className="link">{c.journalAll} <Arrow /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {latest.map((a) => (
              <Link key={a.id} href={`/journal/${a.slug}`} data-reveal className="offer note">
                <span className="small muted">
                  <time dateTime={a.publishedAt!.toISOString()}>{date.format(a.publishedAt!)}</time> · {JOURNAL_CATEGORIES[a.category]?.[lang]}
                </span>
                <span className="h3" lang={a.lang}>{a.title}</span>
                <span className="body" lang={a.lang}>{a.excerpt}</span>
                <span className="link small mt-auto">{c.read} <Arrow /></span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="wrap sec sec-top" aria-labelledby="nl-title">
        <div data-reveal className="grid items-end gap-8 md:grid-cols-[1fr_auto] md:gap-16">
          <div className="flex max-w-[640px] flex-col gap-4">
            <p className="eyebrow">{c.nlLabel}</p>
            <h2 id="nl-title" className="h2">{c.nlTitle}</h2>
            <p className="body">{c.nlP}</p>
          </div>
          <NewsletterForm lang={lang} source="accueil" id="nl-home" />
        </div>
      </section>

      <section className="wrap sec flex flex-col gap-8">
        <p className="eyebrow" data-reveal>{c.offersLabel}</p>
        <div className="grid gap-5 md:grid-cols-2">
          <Link href="/academy" data-reveal className="offer">
            <Poster color="#3A3A40" name="Academy" ratio="16/10" />
            <span className="h3">Academy <span className="arr" aria-hidden="true">→</span></span>
            <span className="body">{c.academy}</span>
            <ul>{c.academyTags.map((x) => <li key={x}>{x}</li>)}</ul>
          </Link>
          <Link href="/services" data-reveal className="offer">
            <Poster color="#1D6B52" name="Services" ratio="16/10" />
            <span className="h3">Services <span className="arr" aria-hidden="true">→</span></span>
            <span className="body">{c.services}</span>
            <ul>{c.servicesTags.map((x) => <li key={x}>{x}</li>)}</ul>
          </Link>
        </div>
      </section>
    </>
  );
}
