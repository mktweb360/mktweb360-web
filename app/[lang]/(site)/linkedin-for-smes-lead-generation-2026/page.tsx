import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ogImagesIntl } from "@/lib/og";
import { BlogBanner } from "@/components/BlogBanner";
import { alternatesFor, langSlug } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { IntlArticleJsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    title: isEn
      ? "LinkedIn for SMEs: Generating Leads in 2026"
      : "LinkedIn pour PME : générer des leads en 2026",
    description: isEn
      ? "LinkedIn for SMEs in 2026: what the Metricool study shows about formats, personal profiles and employee content, plus social selling to generate leads."
      : "LinkedIn pour PME en 2026 : ce que montre l'étude Metricool sur les formats, les profils personnels et le contenu des employés, plus le social selling pour générer des leads.",
    alternates: alternatesFor(`/${lang}/linkedin-for-smes-lead-generation-2026/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/linkedin-for-smes-lead-generation-2026/`,
    },
    openGraph: {
      images: ogImagesIntl("linkedin-for-smes-lead-generation-2026"),
      title: isEn
        ? "LinkedIn for SMEs: Practical Guide to Generating Leads in 2026 | Mkt Web 360"
        : "LinkedIn pour les PME : Guide Pratique pour Générer des Leads en 2026 | Mkt Web 360",
      description: isEn
        ? "What the 2026 Metricool LinkedIn study (673,658 posts) shows for SMEs: personal profiles, carousels, video, Employee Generated Content and social selling."
        : "Ce que montre l'étude LinkedIn 2026 de Metricool (673 658 publications) pour les PME : profils personnels, carrousels, vidéo, EGC et social selling.",
    },
  };
}

const FAQS_EN = [
  {
    q: "How much does it cost to advertise on LinkedIn for an SME?",
    a: "The cost depends on your targeting, objective and competition, so we do not quote a fixed figure here: LinkedIn sets the budget you choose in Campaign Manager. Advertising on LinkedIn is usually more expensive per click than on other networks, so it only pays off when a B2B lead is worth enough. For SMEs with a limited budget, an organic strategy based on employee content is the place to start; we can size a paid test after a free diagnosis.",
  },
  {
    q: "Is it better to post from a personal profile or a company page?",
    a: "In Metricool's 2026 LinkedIn study (673,658 posts from 63,108 accounts), personal profiles had an average engagement rate 63% higher than company pages and drove noticeably more comments, while company pages were shared more. This is an observed pattern, not a promise of results. A sensible approach: keep the company page as a showcase and activate the founder or sales team as content creators.",
  },
  {
    q: "How often should I post on LinkedIn?",
    a: "There is no official ideal number. In the Metricool study, personal profiles averaged about 3 posts per week and company pages about 2.3, but that is what accounts do, not a proven optimum. Pick a rhythm you can sustain for months: consistency matters more than the exact frequency.",
  },
  {
    q: "Does video work on LinkedIn for SMEs?",
    a: "Not as much as you might expect. Metricool's 2026 study found that video adoption has outpaced its performance: carousels and multi-image posts outperformed standard image and video posts on most key metrics. Video can still help to show people and expertise, but test it against carousels rather than assuming it wins.",
  },
];

const FAQS_FR = [
  {
    q: "Combien coûte la publicité sur LinkedIn pour une PME ?",
    a: "Le coût dépend du ciblage, de l'objectif et de la concurrence ; nous ne donnons donc pas de chiffre fixe ici : le budget est celui que vous définissez dans Campaign Manager. La publicité LinkedIn est généralement plus chère au clic que sur d'autres réseaux ; elle n'est rentable que si un lead B2B vaut suffisamment. Pour les PME au budget limité, la stratégie organique basée sur le contenu des employés est le point de départ ; un test payant peut être dimensionné après un diagnostic gratuit.",
  },
  {
    q: "Vaut-il mieux publier depuis le profil personnel ou la page d'entreprise ?",
    a: "Dans l'étude LinkedIn 2026 de Metricool (673 658 publications de 63 108 comptes), les profils personnels avaient un taux d'engagement moyen supérieur de 63 % à celui des pages d'entreprise et généraient nettement plus de commentaires, tandis que les pages d'entreprise étaient plus partagées. C'est une tendance observée, pas une promesse de résultats. Approche raisonnable : garder la page d'entreprise comme vitrine et activer le fondateur ou l'équipe commerciale comme créateurs de contenu.",
  },
  {
    q: "À quelle fréquence dois-je publier sur LinkedIn ?",
    a: "Il n'existe pas de nombre idéal officiel. Dans l'étude Metricool, les profils personnels publiaient environ 3 fois par semaine et les pages d'entreprise environ 2,3, mais c'est ce que font les comptes, pas un optimum prouvé. Choisissez un rythme tenable pendant des mois : la régularité compte plus que la fréquence exacte.",
  },
  {
    q: "La vidéo fonctionne-t-elle sur LinkedIn pour les PME ?",
    a: "Moins qu'on ne le croit. L'étude 2026 de Metricool constate que l'adoption de la vidéo a dépassé sa performance : les carrousels et les publications multi-images ont fait mieux que les images simples et la vidéo sur la plupart des indicateurs. La vidéo peut aider à montrer les personnes et l'expertise, mais testez-la face aux carrousels au lieu de supposer qu'elle gagne.",
  },
];

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  const FAQS = isEn ? FAQS_EN : FAQS_FR;

  return (
    <>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs
          crumbs={[
            { label: isEn ? "Home" : "Accueil", href: `/${lang}/` },
            { label: "Blog", href: `/${lang}/blog/` },
            { label: isEn ? "LinkedIn for SMEs 2026" : "LinkedIn pour PME 2026" },
          ]}
        />
        <p className="text-sm text-accent-500 font-semibold mb-2">
          {isEn ? "Social Media" : "Réseaux Sociaux"}
        </p>
        <IntlArticleJsonLd lang={lang} slug="linkedin-for-smes-lead-generation-2026" headline={isEn ? "LinkedIn for SMEs in 2026: how to generate leads without spending on advertising" : "LinkedIn pour les PME en 2026 : comment générer des leads sans dépenser en publicité"} image="/og-smm.jpg" />
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn
            ? "LinkedIn for SMEs in 2026: how to generate leads without spending on advertising"
            : "LinkedIn pour les PME en 2026 : comment générer des leads sans dépenser en publicité"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn
            ? "What does the data say about LinkedIn in 2026 for a small business? We review the Metricool study (673,658 posts): which formats do better, how personal profiles compare with company pages, and how employee content and social selling can help you generate leads without relying on advertising."
            : "Que disent les données sur LinkedIn en 2026 pour une petite entreprise ? Nous analysons l'étude Metricool (673 658 publications) : quels formats font mieux, comment les profils personnels se comparent aux pages d'entreprise, et comment le contenu des employés et le social selling peuvent aider à générer des leads sans dépendre de la publicité."}
        </p>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            {isEn
              ? "Many SMEs still see LinkedIn as a simple CV database. That is a costly mistake. For businesses selling to other businesses, LinkedIn can generate qualified enquiries without ad spend, although results depend on consistency and on what you publish. The key is understanding what the data shows today."
              : "Beaucoup de PME voient encore LinkedIn comme une simple base de données de CV. C'est une erreur coûteuse. Pour les entreprises qui vendent à d'autres entreprises, LinkedIn peut générer des demandes qualifiées sans dépense publicitaire, même si les résultats dépendent de la régularité et de ce que vous publiez. La clé est de comprendre ce que montrent les données aujourd'hui."}
          </p>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? "The new LinkedIn of 2026: what has changed" : "Le nouveau LinkedIn de 2026 : ce qui a changé"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "The best recent data comes from Metricool's 2026 LinkedIn study, which analysed 673,658 posts from 63,108 accounts worldwide, comparing January–February 2025 with January–February 2026. Overall engagement rose nearly 14%, but likes, comments and shares per post fell, which points to people interacting less visibly. Only 7% of company pages grew enough to move up a follower tier: reach on LinkedIn has to be earned."
                : "Les meilleures données récentes viennent de l'étude LinkedIn 2026 de Metricool, qui a analysé 673 658 publications de 63 108 comptes dans le monde, en comparant janvier–février 2025 à janvier–février 2026. L'engagement global a augmenté de près de 14 %, mais les j'aime, commentaires et partages par publication ont baissé, signe d'interactions moins visibles. Seules 7 % des pages d'entreprise ont gagné assez d'abonnés pour passer à la tranche supérieure : la portée sur LinkedIn se mérite."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "Three findings matter most for an SME: video adoption has outpaced its performance, carousels and multi-image posts do better than standard formats, and personal profiles get a higher engagement rate than company pages. Employee Generated Content (EGC) builds on that last point, but we have no study that proves it is the most powerful organic strategy, so we present it as a sensible approach rather than a fact."
                : "Trois constats comptent le plus pour une PME : l'adoption de la vidéo a dépassé sa performance, les carrousels et les publications multi-images font mieux que les formats standards, et les profils personnels ont un taux d'engagement supérieur à celui des pages d'entreprise. L'Employee Generated Content (EGC) prolonge ce dernier point, mais aucune étude ne prouve que ce soit la stratégie organique la plus puissante : nous le présentons comme une approche raisonnable, pas comme un fait."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn
                ? "Why personal profiles outperform company pages"
                : "Pourquoi les profils personnels surpassent les pages d'entreprise"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "The company page remains necessary as a showcase, but in the study personal profiles had an average engagement rate of 2.60% against 1.60% for company pages, and impressions per post were similar. The study does not explain why; a plausible reading (our interpretation) is that people connect with people more than with logos. Note one nuance: posts with links got more impressions on company pages and fewer on personal profiles."
                : "La page d'entreprise reste nécessaire comme vitrine, mais dans l'étude les profils personnels avaient un taux d'engagement moyen de 2,60 % contre 1,60 % pour les pages d'entreprise, avec des impressions par publication similaires. L'étude n'explique pas pourquoi ; une lecture plausible (notre interprétation) est que les gens se connectent davantage avec des personnes qu'avec des logos. Nuance : les publications avec lien ont obtenu plus d'impressions sur les pages d'entreprise et moins sur les profils personnels."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "For an SME this has a clear strategic implication: you need to activate the founder, the person who leads the business, or the sales team as content creators. The goal is not to become an influencer — it is to share industry knowledge with purpose. That personal presence is also the best complement to a content marketing strategy."
                : "Pour une PME, cela a une implication stratégique claire : il faut activer le fondateur, la personne qui dirige l'entreprise, ou l'équipe commerciale comme créateurs de contenu. L'objectif n'est pas de devenir un influenceur — c'est de partager avec discernement ce qu'on sait déjà du secteur. Cette présence personnelle est aussi le meilleur complément à une stratégie de marketing de contenu."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn
                ? "The formats that work in 2026 with real data"
                : "Les formats qui fonctionnent en 2026 avec des données réelles"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "In the study, carousels and multi-image posts outperformed standard image and video posts across most key metrics, which makes carousels a good format for explaining a process, sharing learnings or breaking down a case step by step. Video was the most-used format on personal profiles yet underperformed carousels, image and multi-image posts. Polls were under 1% of posts but got the highest average impressions on company pages."
                : "Dans l'étude, les carrousels et les publications multi-images ont fait mieux que les images simples et la vidéo sur la plupart des indicateurs clés, ce qui fait du carrousel un bon format pour expliquer un processus, partager des apprentissages ou décomposer un cas étape par étape. La vidéo était le format le plus utilisé sur les profils personnels, mais elle a fait moins bien que les carrousels, les images et les multi-images. Les sondages représentaient moins de 1 % des publications mais obtenaient le plus d'impressions moyennes sur les pages d'entreprise."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "The practical consequence for an SME: you do not need a big production budget. Start with carousels built from your own knowledge, and add short videos only where seeing the person adds something. Measure your own results before committing to a format."
                : "La conséquence pratique pour une PME : pas besoin d'un gros budget de production. Commencez par des carrousels construits à partir de votre propre savoir-faire, et ajoutez des vidéos courtes seulement quand voir la personne apporte quelque chose. Mesurez vos propres résultats avant de vous engager sur un format."}
            </p>
          </section>

          <BlogBanner lang={lang} />

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn
                ? "Employee Generated Content: letting the team speak"
                : "Employee Generated Content : laisser l'équipe s'exprimer"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "Employee Generated Content (EGC) — content created by employees themselves — is a sensible approach given the study's data on personal profiles. When several team members share company-related content from their personal profiles, the brand can widen its reach without ad spend; results depend on the quality and consistency of what they publish."
                : "L'Employee Generated Content (EGC) — le contenu généré par les employés eux-mêmes — est une approche raisonnable au vu des données de l'étude sur les profils personnels. Quand plusieurs membres de l'équipe partagent du contenu lié à l'entreprise depuis leurs profils personnels, la marque peut élargir sa portée sans dépense publicitaire ; les résultats dépendent de la qualité et de la régularité des publications."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "For an SME, activating three or four team members as content creators is worth testing before paying for ads. The coordination is simple: shared themes, freedom of style and consistency. The aim is a distributed, authentic presence that complements the company page."
                : "Pour une PME, activer trois ou quatre membres de l'équipe comme créateurs de contenu mérite d'être testé avant de payer de la publicité. La coordination est simple : des thèmes communs, la liberté de style et la constance. L'objectif est une présence distribuée et authentique, complémentaire de la page d'entreprise."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn
                ? "Social selling: how to turn LinkedIn into a source of clients"
                : "Social selling : comment transformer LinkedIn en source de clients"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "Social selling means using LinkedIn to build relationships that end in commercial opportunities, without resorting to the classic cold message approach. It is based on consistently delivering value so that, when a potential client has a need, your business is the first that comes to mind."
                : "Le social selling consiste à utiliser LinkedIn pour construire des relations qui débouchent sur des opportunités commerciales, sans recourir aux messages froids classiques. Il repose sur l'apport constant de valeur pour que, quand un client potentiel a un besoin, votre entreprise soit la première à lui venir à l'esprit."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "In practice: publish useful content, comment genuinely on posts in your network, and reach out only when there is real context. This way of selling fits naturally within a broader social media marketing strategy oriented towards results."
                : "En pratique : publier du contenu utile, commenter de manière authentique les publications de votre réseau et contacter uniquement lorsqu'il y a un contexte réel. Cette façon de vendre s'intègre naturellement dans une stratégie de social media marketing plus large orientée vers les résultats."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn
                ? "The mistake that destroys the LinkedIn strategy of many SMEs"
                : "L'erreur qui détruit la stratégie LinkedIn de nombreuses PME"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "The most common mistake is inconsistency. Many SMEs start with energy, publish for two weeks and abandon the effort when they do not see immediate results. LinkedIn is a medium-term building channel: results come from sustained, useful posting, not from two weeks of effort."
                : "L'erreur la plus commune est l'inconstance. Beaucoup de PME commencent avec énergie, publient pendant deux semaines et abandonnent en ne voyant pas de résultats immédiats. LinkedIn est un canal de construction à moyen terme : les résultats viennent d'une publication utile et soutenue, pas de deux semaines d'effort."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "The second mistake is turning the profile into a self-promotion catalogue. In our experience, what works on LinkedIn is teaching, contributing and joining the conversation, not only broadcasting. The rule is simple: deliver value most of the time and sell explicitly only occasionally."
                : "La deuxième erreur est de transformer le profil en catalogue d'autopromotion. Selon notre expérience, ce qui fonctionne sur LinkedIn, c'est enseigner, apporter et converser, pas seulement diffuser. La règle est simple : apporter de la valeur la plupart du temps et vendre explicitement seulement de temps en temps."}
            </p>
          </section>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">
              {isEn
                ? "Turn LinkedIn into a client channel for your SME"
                : "Transformez LinkedIn en canal de clients pour votre PME"}
            </h2>
            <p className="text-primary-200 mb-6">
              {isEn
                ? "At Mkt Web 360 we design and execute LinkedIn and social media strategies focused on generating real leads — not just followers."
                : "Chez Mkt Web 360, nous concevons et exécutons des stratégies LinkedIn et réseaux sociaux orientées vers la génération de vrais leads — pas seulement des abonnés."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`/${lang}/contact/`}
                className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors"
              >
                {isEn ? "Talk to a specialist" : "Parler à un spécialiste"}
              </a>
              <a
                href={`/${lang}/${langSlug(lang, "social-media-marketing")}/`}
                className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                {isEn ? "See Social Media service" : "Voir le service Social Media"}
              </a>
            </div>
          </div>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? "Sources" : "Sources"}
            </h2>
            <p className="text-gray-600 leading-relaxed">
              <a href="https://metricool.com/press-release-linkedin-study-2026/" className="text-accent-600 underline" rel="noopener noreferrer" target="_blank">Metricool, 2026 LinkedIn Study (press release)</a>
              {" · "}
              <a href="https://metricool.com/linkedin-trends/" className="text-accent-600 underline" rel="noopener noreferrer" target="_blank">Metricool, LinkedIn Trends 2026</a>
              {isEn
                ? ". Sample: 673,658 posts from 63,108 accounts; the study compares January–February 2025 with January–February 2026."
                : ". Échantillon : 673 658 publications de 63 108 comptes ; l'étude compare janvier–février 2025 à janvier–février 2026."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? "Frequently asked questions" : "Questions fréquentes"}
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="mw-faq group rounded-2xl bg-gray-50 ring-1 ring-gray-200 transition-all duration-300 open:bg-white open:ring-transparent open:shadow-[0_20px_45px_-25px_rgba(124,58,237,0.45)]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-bold text-primary-700 [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xl leading-none text-accent-500 ring-1 ring-gray-200 transition-all duration-300 group-open:rotate-45 group-open:bg-gradient-to-br group-open:from-[#7c3aed] group-open:to-accent-500 group-open:text-white group-open:ring-0" aria-hidden="true">+</span>
                  </summary>
                  <div className="mw-faq-body px-6 pb-6 text-gray-600 leading-relaxed">{faq.a}</div>
                </details>
              ))}
            </div>
          </section>
        </div>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <a
            href={`/${lang}/blog/`}
            className="text-accent-500 hover:text-accent-600 font-medium text-sm"
          >
            {isEn ? "← Back to blog" : "← Retour au blog"}
          </a>
        </nav>
      </div>
    </>
  );
}
