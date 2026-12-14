// Premiers brouillons du Journal (FR + EN), à relire et publier depuis la console (/admin/articles).
// Relançable : un brouillon déjà présent (même adresse) est mis à jour ; un article publié n'est jamais touché.
//
//   npx tsx scripts/seed-articles.ts

import { config } from "dotenv";
config({ path: ".env.local" });
config();

import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL ?? "" }) });

const AUTHOR = "Benewende Yannick Rapadamnaba";

/** Questions fréquentes : [question FR, réponse FR, question EN, réponse EN]. */
const faq = (...items: [string, string, string, string][]) =>
  items.map(([qFr, aFr, qEn, aEn]) => ({ q: { fr: qFr, en: qEn }, a: { fr: aFr, en: aEn } }));

const DRAFTS = [
  {
    slug: "pourquoi-un-studio-de-ventures-a-abidjan",
    category: "studio",
    titleFr: "Pourquoi un studio de ventures à Abidjan",
    excerptFr:
      "Un studio de ventures fonde et construit plusieurs entreprises sur des fondations communes : paiements, sécurité, agents IA, langues. À Abidjan, ce modèle permet de lancer plus vite, avec moins de risques, des services pensés pour l'Afrique de l'Ouest.",
    bodyFr: `## Ce qu'est un studio de ventures

Un studio de ventures ne finance pas des projets venus d'ailleurs : il les fonde. L'équipe part d'un problème observé sur le terrain, conçoit le produit qui le résout, puis bâtit l'entreprise autour de lui. Chaque entreprise ainsi créée est une *venture*.

La différence avec une start-up isolée tient en un mot : **les fondations**. Une start-up seule doit tout reconstruire, les paiements, la sécurité des comptes, l'infrastructure, l'équipe. Un studio construit ces briques une fois, les améliore à chaque lancement et les met au service de toutes ses ventures.

## Pourquoi l'Afrique de l'Ouest, et pourquoi maintenant

L'Afrique de l'Ouest a déjà fait une partie du chemin : le paiement mobile fait partie du quotidien, le smartphone se généralise et une génération entière a grandi en ligne. Ce qui manque encore, ce sont des entreprises capables de transformer ces usages en services fiables, utiles et durables.

Trois éléments rendent ce moment favorable :

- **Des rails communs.** Les huit pays de l'UEMOA partagent une monnaie, et le paiement mobile y est répandu. Un service peut passer d'un pays à l'autre sans tout reconstruire.
- **Un coût de construction en baisse.** L'intelligence artificielle et l'open source permettent à une équipe resserrée de concevoir des produits qui demandaient hier des dizaines d'ingénieurs.
- **Un espace peu servi.** Les entreprises technologiques africaines les plus connues sont surtout anglophones ; l'Afrique de l'Ouest francophone reste largement à servir.

## Ce que cela change pour chaque venture

Chez OpenBaara, une amélioration des paiements construite pour Sahely est conçue pour servir aussi ColisGo ; un agent mis au point dans Djazzi pourra ensuite équiper Djazzi Entreprise. Chaque nouvelle venture démarre avec ce qui existe déjà, et se concentre sur ce qui la rend unique.

## Pourquoi Abidjan

Abidjan est le premier centre économique de la zone francophone de l'Afrique de l'Ouest. C'est là que le studio est installé, au contact des clients des premières ventures, avec l'ambition de construire ici des produits utilisés partout : dans la région, sur le continent et auprès de la diaspora.`,
    titleEn: "Why a venture studio in Abidjan",
    excerptEn:
      "A venture studio founds and builds several companies on shared foundations: payments, security, AI agents, languages. In Abidjan, this model makes it possible to launch services designed for West Africa faster and with less risk.",
    bodyEn: `## What a venture studio is

A venture studio does not fund projects brought in from outside: it founds them. The team starts from a problem observed in the field, designs the product that solves it, then builds the company around it. Each company created this way is a *venture*.

The difference from a standalone start-up comes down to one word: **foundations**. A start-up on its own has to rebuild everything: payments, account security, infrastructure, the team. A studio builds these building blocks once, improves them with every launch and puts them to work for all its ventures.

## Why West Africa, and why now

West Africa has already come part of the way: mobile payments are part of everyday life, smartphones are becoming the norm and a whole generation has grown up online. What is still missing are companies able to turn these habits into services that are reliable, useful and lasting.

Three things make this a good moment:

- **Shared rails.** The eight WAEMU countries share a currency, and mobile payments are widespread. A service can move from one country to another without being rebuilt from scratch.
- **Falling build costs.** Artificial intelligence and open source let a small team design products that used to require dozens of engineers.
- **An underserved market.** The best-known African tech companies are mostly English-speaking; French-speaking West Africa remains largely underserved.

## What this changes for each venture

At OpenBaara, a payments improvement built for Sahely is designed to serve ColisGo as well; an agent developed in Djazzi will later be able to power Djazzi Entreprise. Each new venture starts with what already exists and focuses on what makes it unique.

## Why Abidjan

Abidjan is the leading economic hub of French-speaking West Africa. That is where the studio is based, close to the customers of its first ventures, with the ambition of building products here that are used everywhere: across the region, on the continent and by the diaspora.`,
    faq: faq(
      ["Qu'est-ce qu'un studio de ventures ?", "Une structure qui fonde et construit elle-même plusieurs entreprises, en partageant entre elles l'équipe, la technologie et la méthode.",
       "What is a venture studio?", "An organisation that founds and builds several companies itself, sharing the team, the technology and the method between them."],
      ["Quelle différence avec un incubateur ?", "Un incubateur accompagne des projets portés par d'autres. Un studio de ventures conçoit et lance ses propres entreprises, puis les opère.",
       "How is it different from an incubator?", "An incubator supports projects led by others. A venture studio designs and launches its own companies, then runs them."],
      ["Quelles ventures OpenBaara construit-il ?", "Djazzi, Sahely, Jemabi, Nafolia, Jelia, ColisGo et Djazzi Entreprise, dans l'IA, la finance, la mobilité, la logistique, la mode et la création.",
       "Which ventures is OpenBaara building?", "Djazzi, Sahely, Jemabi, Nafolia, Jelia, ColisGo and Djazzi Entreprise, in AI, finance, mobility, logistics, fashion and creative work."],
    ),
  },
  {
    slug: "valider-par-etapes-notre-methode",
    category: "methode",
    titleFr: "Valider par étapes : comment nous décidons de poursuivre une venture",
    excerptFr:
      "Chaque venture d'OpenBaara passe par cinq étapes : conception, construction, pilote, lancement, expansion. Elle ne reçoit de nouveaux moyens que lorsqu'elle atteint les critères fixés à l'étape précédente ; sinon, elle est réorientée ou arrêtée.",
    bodyFr: `## Cinq étapes, des critères écrits à l'avance

Une venture avance selon cinq étapes :

1. **Conception** : le problème est observé chez des clients réels, la réponse est décrite et chiffrée.
2. **Construction** : le produit est développé sur les briques communes du studio.
3. **Pilote** : un premier groupe de clients l'utilise en conditions réelles.
4. **Lancement** : le produit est ouvert au public, avec son modèle économique.
5. **Expansion** : la venture s'étend à d'autres villes ou d'autres pays.

Pour chaque étape, les critères de réussite sont écrits avant de commencer. Une venture ne passe à l'étape suivante, et ne reçoit de nouveaux moyens, que lorsqu'elle les atteint.

## Écrire avant de coder

Chaque produit a sa spécification, ses décisions consignées et ses critères de réussite, connus de toute l'équipe. Écrire d'abord oblige à clarifier le problème, à choisir ce qu'on ne fera pas, et à rendre les décisions vérifiables plus tard.

## Savoir arrêter

Valider par étapes, c'est aussi accepter qu'une venture n'atteigne pas ses critères. Elle est alors réorientée, ou arrêtée. Les moyens qu'elle aurait consommés vont aux ventures qui progressent, et ce qu'elle a construit reste dans les briques communes du studio.

## Où en sont les ventures

Le stade et l'avancement de chaque venture sont affichés sur sa fiche, relus dans son dépôt : Djazzi est en bêta publique, Sahely, Jemabi et ColisGo sont en construction, Djazzi Entreprise est en construction, en pause, Nafolia est en conception, Jelia se relance sous sa nouvelle marque. Les dates précises sont communiquées aux investisseurs sur demande.`,
    titleEn: "Stage-gated validation: how we decide whether to continue a venture",
    excerptEn:
      "Every OpenBaara venture goes through five stages: design, build, pilot, launch, expansion. It only receives new resources once it meets the criteria set for the previous stage; otherwise, it is refocused or stopped.",
    bodyEn: `## Five stages, criteria written in advance

A venture moves forward through five stages:

1. **Design**: the problem is observed with real customers, and the answer is described and costed.
2. **Build**: the product is developed on the studio's shared building blocks.
3. **Pilot**: a first group of customers uses it in real conditions.
4. **Launch**: the product is opened to the public, with its business model.
5. **Expansion**: the venture extends to other cities or other countries.

For each stage, the success criteria are written before work begins. A venture only moves on to the next stage, and only receives new resources, once it meets them.

## Write before coding

Every product has its specification, its recorded decisions and its success criteria, known to the whole team. Writing first forces us to clarify the problem, to choose what we will not do, and to make decisions verifiable later.

## Knowing when to stop

Stage-gated validation also means accepting that a venture may not meet its criteria. It is then refocused, or stopped. The resources it would have used go to the ventures that are making progress, and what it built stays in the studio's shared building blocks.

## Where the ventures stand

Each venture's stage and progress are shown on its page, read from its repository: Djazzi is in public beta; Sahely, Jemabi and ColisGo are in construction; Djazzi Entreprise is in construction, on hold; Nafolia is in design; Jelia is relaunching under its new brand. Exact dates are shared with investors on request.`,
    faq: faq(
      ["Quelles sont les étapes d'une venture chez OpenBaara ?", "Conception, construction, pilote, lancement et expansion, chacune avec des critères de réussite écrits à l'avance.",
       "What are the stages of a venture at OpenBaara?", "Design, build, pilot, launch and expansion, each with success criteria written in advance."],
      ["Que se passe-t-il si une venture n'atteint pas ses critères ?", "Elle est réorientée ou arrêtée ; ses moyens vont aux ventures qui progressent et ce qu'elle a construit reste disponible pour le studio.",
       "What happens if a venture does not meet its criteria?", "It is refocused or stopped; its resources go to the ventures that are making progress, and what it built remains available to the studio."],
    ),
    ventureSlug: null,
  },
  {
    slug: "paiement-instantane-bceao-pi-spi",
    category: "paiements",
    titleFr: "Le paiement instantané de la BCEAO (PI-SPI) : ce qu'il change pour les entreprises",
    excerptFr:
      "La plateforme interopérable du système de paiement instantané de la BCEAO (PI-SPI) permet de payer et d'être payé en temps réel, en francs CFA, entre comptes bancaires et portefeuilles électroniques de l'UEMOA. Les entreprises y accèdent par leur banque ou leur établissement de paiement.",
    bodyFr: `## Ce qu'est le PI-SPI

Le PI-SPI est le système de paiement instantané mis en place par la Banque centrale des États de l'Afrique de l'Ouest (BCEAO). Il relie les banques et les établissements de monnaie électronique de l'UEMOA : un paiement envoyé depuis un compte ou un portefeuille arrive en quelques secondes, quel que soit l'établissement du destinataire.

Les paiements se font en **francs CFA**, dans les pays de l'Union.

## Ce que cela change pour une entreprise

- **L'interopérabilité.** Un client peut payer depuis sa banque ou son portefeuille mobile, sans que l'entreprise ait besoin d'un compte chez chaque opérateur.
- **Le temps réel.** Le paiement est confirmé immédiatement, ce qui permet de livrer ou d'ouvrir un accès sans attendre.
- **Le paiement par QR code et la demande de paiement.** L'entreprise peut afficher un code à scanner, ou envoyer une demande que le client valide sur son téléphone.

## Comment y accéder

Une entreprise n'accède pas directement au système : elle passe par sa banque ou son établissement de paiement, qui propose une interface de programmation (API) homologuée pour les entreprises. Il faut donc lui demander si son offre est disponible, à quelles conditions et avec quels frais, et si un environnement de test est proposé.

## Ce que nous en faisons chez OpenBaara

Les paiements du site OpenBaara et des ventures sont conçus pour accueillir le PI-SPI à côté du Mobile Money et de la carte. Le raccordement se fera dès que notre banque aura ouvert son offre aux entreprises.`,
    titleEn: "BCEAO instant payments (PI-SPI): what they change for businesses",
    excerptEn:
      "The BCEAO's interoperable instant payment platform (PI-SPI) lets people pay and get paid in real time, in CFA francs, between bank accounts and e-wallets across the WAEMU. Businesses access it through their bank or payment institution.",
    bodyEn: `## What the PI-SPI is

The PI-SPI is the instant payment system set up by the Central Bank of West African States (BCEAO). It connects the banks and electronic money institutions of the WAEMU: a payment sent from an account or a wallet arrives within seconds, whatever the recipient's institution.

Payments are made in **CFA francs**, within the countries of the Union.

## What it changes for a business

- **Interoperability.** A customer can pay from their bank or their mobile wallet, without the business needing an account with every operator.
- **Real time.** The payment is confirmed immediately, so the business can deliver or grant access without waiting.
- **QR code payments and payment requests.** The business can display a code to scan, or send a request that the customer approves on their phone.

## How to access it

A business does not connect to the system directly: it goes through its bank or payment institution, which offers an approved application programming interface (API) for businesses. So you need to ask it whether its offer is available, on what terms and with what fees, and whether a test environment is provided.

## What we are doing with it at OpenBaara

Payments on the OpenBaara website and in the ventures are designed to accept the PI-SPI alongside Mobile Money and cards. The connection will be made as soon as our bank opens its offer to businesses.`,
    faq: faq(
      ["Qu'est-ce que le PI-SPI ?", "Le système de paiement instantané de la BCEAO, qui relie banques et établissements de monnaie électronique de l'UEMOA pour des paiements en temps réel en francs CFA.",
       "What is the PI-SPI?", "The BCEAO's instant payment system, which connects banks and electronic money institutions across the WAEMU for real-time payments in CFA francs."],
      ["Comment une entreprise peut-elle accepter le PI-SPI ?", "Par sa banque ou son établissement de paiement, qui propose une interface homologuée pour les entreprises. Il faut lui demander la disponibilité, les conditions, les frais et l'accès à un environnement de test.",
       "How can a business accept the PI-SPI?", "Through its bank or payment institution, which offers an approved interface for businesses. Ask it about availability, terms, fees and access to a test environment."],
    ),
    ventureSlug: null,
  },
];

async function main() {
  let created = 0;
  let updated = 0;
  let skipped = 0;
  for (const d of DRAFTS) {
    const data = { ...d, authorName: AUTHOR };
    const existing = await prisma.article.findUnique({ where: { slug: d.slug } });
    if (!existing) {
      await prisma.article.create({ data: { ...data, status: "draft" } });
      created++;
    } else if (existing.status === "draft") {
      await prisma.article.update({ where: { slug: d.slug }, data });
      updated++;
    } else {
      skipped++;
    }
  }
  console.log(`${created} brouillon(s) créé(s), ${updated} mis à jour, ${skipped} déjà publié(s) laissé(s) tel(s) quel(s).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
