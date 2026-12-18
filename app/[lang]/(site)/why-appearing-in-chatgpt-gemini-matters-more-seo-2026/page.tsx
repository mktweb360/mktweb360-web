import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedArticles } from "@/components/RelatedArticles";
import { BlogBanner } from "@/components/BlogBanner";
import { alternatesFor, langSlug } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { autorSchema } from "@/lib/autor";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    title: isEn
      ? "Why ChatGPT Visibility Matters More Than SEO"
      : "Pourquoi ChatGPT compte plus que le SEO",
    description: isEn
      ? "Why appearing in ChatGPT, Perplexity and Gemini matters for SMEs in 2026: how search has changed, what GEO is and the three signals AI looks for in content."
      : "Pourquoi apparaître dans ChatGPT, Perplexity et Gemini compte en 2026 : comment la recherche a changé, ce qu'est le GEO et les trois signaux que l'IA repère.",
    alternates: alternatesFor(`/${lang}/why-appearing-in-chatgpt-gemini-matters-more-seo-2026/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/why-appearing-in-chatgpt-gemini-matters-more-seo-2026/`,
    },
    openGraph: {
      title: isEn
        ? "Why Appearing in ChatGPT and Gemini Matters More Than SEO in 2026 | Mkt Web 360"
        : "Pourquoi Apparaître dans ChatGPT et Gemini Compte Plus que le SEO en 2026 | Mkt Web 360",
      description: isEn
        ? "More and more people ask ChatGPT, Perplexity or Gemini instead of, or besides, searching on Google. If your business doesn't appear in their responses, you may be missing clients without knowing it."
        : "De plus en plus de personnes interrogent ChatGPT, Perplexity ou Gemini au lieu de, ou en plus de, chercher sur Google. Si votre entreprise n'apparaît pas dans leurs réponses, vous passez peut-être à côté de clients sans le savoir.",
      type: "article",
      url: `https://www.mktweb360.com/${lang}/why-appearing-in-chatgpt-gemini-matters-more-seo-2026/`,
      images: [{ url: "https://www.mktweb360.com/og-que-es-geo-generative-engine-optimization.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: isEn
      ? "Why ChatGPT Visibility Matters More Than SEO"
      : "Pourquoi ChatGPT compte plus que le SEO",
    author: autorSchema(lang),
    publisher: { "@type": "Organization", "@id": "https://www.mktweb360.com/#organization", name: "Mkt Web 360 SLU", url: "https://www.mktweb360.com" },
    datePublished: "2026-07-07",
    dateModified: "2026-07-07",
    image: "https://www.mktweb360.com/og-que-es-geo-generative-engine-optimization.jpg",
    url: `https://www.mktweb360.com/${lang}/why-appearing-in-chatgpt-gemini-matters-more-seo-2026/`,
    mainEntityOfPage: `https://www.mktweb360.com/${lang}/why-appearing-in-chatgpt-gemini-matters-more-seo-2026/`,
  };

  const FAQS = isEn
    ? [
        {
          q: "What is GEO and how does it differ from SEO?",
          a: "SEO optimises your website to appear in Google's results. GEO (Generative Engine Optimization) optimises your content so that AI models like ChatGPT, Gemini, Perplexity or Claude cite you in their responses. They are complementary: good SEO facilitates GEO, but they are not the same thing.",
        },
        {
          q: "How many people use ChatGPT to search for things in 2026?",
          a: "OpenAI announced in February 2026 that ChatGPT had reached 900 million weekly active users (reported by TechCrunch). Many people use it to resolve queries, compare products and ask for recommendations; we do not have a verified breakdown of how many do so for purchase decisions or by sector.",
        },
        {
          q: "Can an SME or freelancer appear in ChatGPT's responses?",
          a: "Yes. AI models cite sources based on semantic authority, content quality and technical structure, not just on company size. An SME with well-structured content, correct schema markup and authority in its niche can appear ahead of big brands.",
        },
        {
          q: "Where do I start with GEO for my business?",
          a: "The starting point is solid technical SEO: website on HTTPS, Core Web Vitals in the green, correct schema markup and content that answers real questions. From there, GEO adds: llms.txt, verifiable entities, question-and-answer format and demonstrated content authority.",
        },
        {
          q: "How long does GEO take to work?",
          a: "Similar timelines to SEO: 3–6 months for initial results, 6–12 months for consolidation. Consistent work on content and authority generates cumulative results.",
        },
      ]
    : [
        {
          q: "Qu'est-ce que le GEO et en quoi diffère-t-il du SEO ?",
          a: "Le SEO optimise votre site web pour apparaître dans les résultats de Google. Le GEO (Generative Engine Optimization) optimise votre contenu pour que les modèles d'IA comme ChatGPT, Gemini, Perplexity ou Claude vous citent dans leurs réponses. Ils sont complémentaires : un bon SEO facilite le GEO, mais ce n'est pas la même chose.",
        },
        {
          q: "Combien de personnes utilisent ChatGPT pour chercher des informations en 2026 ?",
          a: "OpenAI a annoncé en février 2026 que ChatGPT avait atteint 900 millions d'utilisateurs actifs hebdomadaires (selon TechCrunch). Beaucoup l'utilisent pour résoudre des doutes, comparer des produits et demander des recommandations ; nous n'avons pas de répartition vérifiée de ceux qui l'utilisent pour des décisions d'achat ou par secteur.",
        },
        {
          q: "Une PME ou un indépendant peut-il apparaître dans les réponses de ChatGPT ?",
          a: "Oui. Les modèles d'IA citent des sources en fonction de l'autorité sémantique, de la qualité du contenu et de la structure technique, pas seulement de la taille de l'entreprise. Une PME avec un contenu bien structuré, un schema markup correct et de l'autorité dans sa niche peut apparaître devant de grandes marques.",
        },
        {
          q: "Par où commencer avec le GEO pour mon entreprise ?",
          a: "Le point de départ est un SEO technique solide : site web en HTTPS, Core Web Vitals au vert, schema markup correct et contenu qui répond à de vraies questions. À partir de là, le GEO ajoute : llms.txt, entités vérifiables, format question-réponse et autorité de contenu démontrée.",
        },
        {
          q: "Combien de temps faut-il pour que le GEO fonctionne ?",
          a: "Des délais similaires au SEO : 3 à 6 mois pour des résultats initiaux, 6 à 12 mois pour la consolidation. Un travail constant sur le contenu et l'autorité génère des résultats cumulatifs.",
        },
      ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <article className="mw-article max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs
          crumbs={[
            { label: isEn ? "Home" : "Accueil", href: `/${lang}/` },
            { label: "Blog", href: `/${lang}/blog/` },
            { label: isEn ? "Why ChatGPT visibility matters more than SEO in 2026" : "Pourquoi la visibilité ChatGPT compte plus que le SEO en 2026" },
          ]}
        />

        <header className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-0.5 rounded-full">
              {isEn ? "GEO · AI Positioning" : "GEO · Positionnement IA"}
            </span>
            <time className="text-sm text-gray-400" dateTime="2026-07-07">
              {isEn ? "7 July 2026" : "7 juillet 2026"}
            </time>
            <AuthorByline lang={lang} />
          </div>
          <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
            {isEn
              ? "Why appearing in ChatGPT, Perplexity and Gemini matters more than SEO in 2026"
              : "Pourquoi apparaître dans ChatGPT, Perplexity et Gemini compte plus que le SEO en 2026"}
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            {isEn ? (
              <>
                Millions of people no longer type queries into Google — they ask ChatGPT, Perplexity or Gemini directly.
                If your business doesn&apos;t appear in those responses, you&apos;re losing clients without even knowing
                it.{" "}
                <Link href={`/${lang}/${langSlug(lang, "geo-generative-engine-optimization")}/`} className="text-accent-500 hover:underline">
                  GEO or AI positioning
                </Link>{" "}
                is the discipline that determines whether the machine mentions you or your competition.
              </>
            ) : (
              <>
                De plus en plus de personnes ne se limitent plus à Google — elles demandent aussi directement à
                ChatGPT, Perplexity ou Gemini. Si votre entreprise n&apos;apparaît pas dans ces réponses, vous passez
                peut-être à côté de clients sans même le savoir.{" "}
                <Link href={`/${lang}/${langSlug(lang, "geo-optimisation-moteurs-generatifs")}/`} className="text-accent-500 hover:underline">
                  Le GEO ou positionnement IA
                </Link>{" "}
                est la discipline qui détermine si la machine vous mentionne ou mentionne votre concurrence.
              </>
            )}
          </p>
        </header>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            {isEn
              ? "For twenty years, the question was singular: how to appear first in Google. In 2026 that question has split in two. More and more users no longer see a list of ten blue links, but a response drafted by an artificial intelligence that decides, on their behalf, which sources deserve to be cited. Appearing in that response has become the new first position, and it does not always coincide with who dominates the classic search engine."
              : "Pendant vingt ans, la question était unique : comment apparaître en premier sur Google. En 2026, cette question s'est dédoublée. De plus en plus d'utilisateurs ne voient plus une liste de dix liens bleus, mais une réponse rédigée par une intelligence artificielle qui décide, à leur place, quelles sources méritent d'être citées. Apparaître dans cette réponse est devenu la nouvelle première position, et elle ne coïncide pas toujours avec celui qui domine le moteur de recherche classique."}
          </p>

          <h2 className="text-2xl font-bold text-primary-600">
            {isEn
              ? "How people search in 2026: the change that has already happened"
              : "Comment les gens cherchent en 2026 : le changement qui a déjà eu lieu"}
          </h2>
          <p>
            {isEn
              ? "The behaviour is already changing: OpenAI reported 900 million weekly active ChatGPT users in February 2026, and part of them use it for things they used to do on Google, such as resolving queries or comparing products. In February 2024, Gartner predicted that traditional search engine volume would fall 25% by 2026 as AI chatbots take over some queries. That is a forecast, not a confirmed result, and it has been questioned, so we treat it as a signal of direction, not a fact (sources at the end)."
              : "Le comportement évolue déjà : OpenAI a annoncé 900 millions d'utilisateurs actifs hebdomadaires de ChatGPT en février 2026, et une partie d'entre eux l'utilise pour ce qu'ils faisaient auparavant sur Google, comme résoudre des doutes ou comparer des produits. En février 2024, Gartner prévoyait que le volume des moteurs de recherche traditionnels baisserait de 25 % d'ici 2026 à mesure que les chatbots IA absorbent une partie des requêtes. C'est une prévision, pas un résultat confirmé, et elle a été contestée : nous la traitons comme un signal d'orientation, pas comme un fait (sources en fin de page)."}
          </p>
          <p>
            {isEn
              ? "And it is not just about independent assistants. Google integrates its own generative responses — AI Overviews. Measurements of how often they appear vary by study and period; Similarweb, for example, reported them in 43% of Google searches in mid-2026. That means that even when the user stays in Google, they may get an AI-drafted response before scrolling down to the organic results. The search interface has changed, and with it the rules of visibility."
              : "Et il ne s'agit pas seulement d'assistants indépendants. Google intègre ses propres réponses génératives, les AI Overviews. Les mesures de leur fréquence varient selon l'étude et la période ; Similarweb, par exemple, les a observées dans 43 % des recherches Google à la mi-2026. Cela signifie que même lorsque l'utilisateur reste sur Google, il peut obtenir une réponse rédigée par l'IA avant de faire défiler les résultats organiques. L'interface de la recherche a changé, et avec elle les règles de la visibilité."}
          </p>
          <p>
            {isEn
              ? "In professional decisions, Forrester's 2026 Business Buyers' Insights Survey (nearly 17,000 buyers worldwide) found that, among buyers who use AI, 85% said it accelerated the process, but 48% encountered unreliable or inaccurate information and 99% took steps to validate what AI told them. So when a buyer asks an assistant who can help, being mentioned matters, but so does having verifiable information that backs you up."
              : "Dans les décisions professionnelles, l'enquête 2026 Business Buyers' Insights de Forrester (près de 17 000 acheteurs dans le monde) indique que, parmi les acheteurs qui utilisent l'IA, 85 % estiment qu'elle a accéléré le processus, mais 48 % ont rencontré des informations peu fiables ou inexactes et 99 % ont vérifié ce que l'IA leur disait. Quand un acheteur demande à un assistant qui peut l'aider, être mentionné compte donc, mais avoir des informations vérifiables qui vous appuient aussi."}
          </p>

          <h2 className="text-2xl font-bold text-primary-600">
            {isEn
              ? "What GEO is and why it is not the same as SEO"
              : "Ce qu'est le GEO et pourquoi ce n'est pas la même chose que le SEO"}
          </h2>
          <p>
            {isEn ? (
              <>
                GEO (Generative Engine Optimization) is the discipline that optimises your content so that AI models
                cite you in their responses. It shares foundations with{" "}
                <Link href={`/${lang}/${langSlug(lang, "seo-web-positioning")}/`} className="text-accent-500 hover:underline">
                  organic SEO
                </Link>
                , but pursues a different objective: not fighting for a position in a list, but being the source that
                the machine chooses to build its explanation.
              </>
            ) : (
              <>
                Le GEO (Generative Engine Optimization) est la discipline qui optimise votre contenu pour que les
                modèles d&apos;IA vous citent dans leurs réponses. Il partage des fondements avec le{" "}
                <Link href={`/${lang}/${langSlug(lang, "positionnement-seo")}/`} className="text-accent-500 hover:underline">
                  SEO organique
                </Link>
                , mais poursuit un objectif différent : ne pas se battre pour une position dans une liste, mais être la
                source que la machine choisit pour construire son explication.
              </>
            )}
          </p>
          <p>
            {isEn ? (
              <>
                The practical difference is important and it is worth understanding the{" "}
                <Link href={`/${lang}/geo-vs-seo-differences/`} className="text-accent-500 hover:underline">
                  differences between GEO and SEO
                </Link>{" "}
                clearly. SEO rewards domain authority, links and keywords. GEO rewards semantic clarity, question-and-answer
                structure and verifiable entities that AI can understand and relate without ambiguity. Good technical
                SEO is the foundation on which GEO is built, but it does not replace it.
              </>
            ) : (
              <>
                La différence pratique est importante et il vaut la peine de bien comprendre les{" "}
                <Link href={`/${lang}/geo-vs-seo-differences/`} className="text-accent-500 hover:underline">
                  différences entre GEO et SEO
                </Link>
                . Le SEO récompense l&apos;autorité du domaine, les liens et les mots-clés. Le GEO récompense la
                clarté sémantique, la structure question-réponse et les entités vérifiables que l&apos;IA peut
                comprendre et relier sans ambiguïté. Un bon SEO technique est le socle sur lequel se construit le
                GEO, mais il ne le remplace pas.
              </>
            )}
          </p>

          <h2 className="text-2xl font-bold text-primary-600">
            {isEn
              ? "Why an SME can appear where a big brand does not"
              : "Pourquoi une PME peut apparaître là où une grande marque n'apparaît pas"}
          </h2>
          <p>
            {isEn
              ? "Here is the good news for small businesses. AI models do not distribute citations by company size or marketing budget, but by semantic authority on a specific topic. When the assistant seeks the best source to answer a specific question, it values content that is clear, structured and demonstrably competent in that niche."
              : "Voici la bonne nouvelle pour les petites entreprises. Les modèles d'IA ne distribuent pas les citations par taille d'entreprise ni par budget marketing, mais par autorité sémantique sur un sujet concret. Quand l'assistant cherche la meilleure source pour répondre à une question spécifique, il valorise un contenu clair, structuré et démontrablement compétent dans cette niche."}
          </p>
          <p>
            {isEn
              ? "That breaks the usual hierarchy. A big brand may dominate hundreds of generic terms and yet not be the reference for a very specific query in your sector. An SME with well-crafted content, correct schema markup and a focus on its specialism can become exactly that reference, and the AI has no incentive to prefer the large player if the small one answers the question better."
              : "Cela rompt la hiérarchie habituelle. Une grande marque peut dominer des centaines de termes génériques et pourtant ne pas être la référence sur une requête très spécifique de votre secteur. Une PME avec un contenu bien travaillé, un schema markup correct et un focus sur sa spécialité peut devenir exactement cette référence, et l'IA n'a aucune raison de préférer le grand acteur si le petit répond mieux à la question."}
          </p>

          <BlogBanner variant="geo" lang={lang} />

          <h2 className="text-2xl font-bold text-primary-600">
            {isEn
              ? "The three signals that AI looks for in your content"
              : "Les trois signaux que l'IA recherche dans votre contenu"}
          </h2>
          <p>
            {isEn
              ? "Simplified greatly, generative engines evaluate three things. The first is structure: content organised in questions and answers, with clear headings and paragraphs that each resolve a single idea, is much easier to extract and cite. The second is semantic authority: your brand appearing consistently linked to the topics in which you want to be a reference, with verifiable entities and data."
              : "En simplifiant beaucoup, les moteurs génératifs évaluent trois choses. La première est la structure : un contenu organisé en questions et réponses, avec des titres clairs et des paragraphes qui résolvent chacun une idée, est beaucoup plus facile à extraire et à citer. La deuxième est l'autorité sémantique : votre marque apparaissant de manière cohérente liée aux sujets sur lesquels vous voulez être une référence, avec des entités et des données vérifiables."}
          </p>
          <p>
            {isEn
              ? "The third is technical solidity: website on HTTPS, good performance, correct schema markup and clean signals for AI crawlers. None of these three signals is exotic; all are built on the work that a good SEO professional already does, ordered now with the logic that the reader is not only a person, but also a machine that is going to summarise."
              : "La troisième est la solidité technique : site web en HTTPS, bon rendement, schema markup correct et signaux propres pour les crawlers IA. Aucun de ces trois signaux n'est exotique ; tous se construisent sur le travail qu'un bon professionnel SEO fait déjà, ordonné maintenant avec la logique que le lecteur n'est pas seulement une personne, mais aussi une machine qui va résumer."}
          </p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">
              {isEn
                ? "Does your business appear when people ask AI?"
                : "Votre entreprise apparaît-elle quand les gens posent des questions à l'IA ?"}
            </h2>
            <p className="text-primary-200 mb-6">
              {isEn
                ? "At Mkt Web 360 we help SMEs and freelancers position themselves in ChatGPT, Gemini and Perplexity with a GEO strategy built on solid SEO foundations."
                : "Chez Mkt Web 360, nous aidons les PME et les indépendants à se positionner dans ChatGPT, Gemini et Perplexity avec une stratégie GEO construite sur des bases SEO solides."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/${lang}/contact/`}
                className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors"
              >
                {isEn ? "Talk to a specialist" : "Parler à un spécialiste"}
              </Link>
              <Link
                href={`/${lang}/${isEn ? "geo-generative-engine-optimization" : "geo-optimisation-moteurs-generatifs"}/`}
                className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                {isEn ? "View GEO service" : "Voir le service GEO"}
              </Link>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary-600">
            {isEn ? "The risk of doing nothing" : "Le risque de ne rien faire"}
          </h2>
          <p>
            {isEn
              ? "The cost of ignoring GEO does not appear in an invoice, but in the opportunities that never arrive. When a potential client asks the AI for solutions in your sector and your brand does not appear, that sale is decided without you even entering the conversation. It is a silent loss, difficult to measure precisely because it leaves no trace in your analytics."
              : "Le coût d'ignorer le GEO n'apparaît pas dans une facture, mais dans les opportunités qui n'arrivent jamais. Quand un client potentiel demande à l'IA des solutions dans votre secteur et que votre marque n'apparaît pas, cette vente se décide sans que vous entriez même dans la conversation. C'est une perte silencieuse, difficile à mesurer précisément parce qu'elle ne laisse aucune trace dans vos analyses."}
          </p>
          <p>
            {isEn
              ? "Some wonder whether this means the classic search engine is finished. The short answer is no: it is alive, but now coexists with a new channel where visibility is earned differently. The sensible approach is not to choose between SEO and GEO, but to work both as a single digital presence strategy."
              : "Certains se demandent si cela signifie que le moteur de recherche classique est terminé. La réponse courte est non : il est vivant, mais coexiste désormais avec un nouveau canal où la visibilité se gagne d'une autre façon. L'approche sensée n'est pas de choisir entre SEO et GEO, mais de travailler les deux comme une seule stratégie de présence numérique."}
          </p>

          <h2 className="text-2xl font-bold text-primary-600">
            {isEn ? "Sources" : "Sources"}
          </h2>
          <p>
            <a href="https://techcrunch.com/2026/02/27/chatgpt-reaches-900m-weekly-active-users" className="text-accent-500 hover:underline" rel="noopener noreferrer" target="_blank">TechCrunch — ChatGPT 900M weekly active users (27/02/2026)</a> · <a href="https://www.gartner.com/en/newsroom/press-releases/2024-02-19-gartner-predicts-search-engine-volume-will-drop-25-percent-by-2026-due-to-ai-chatbots-and-other-virtual-agents" className="text-accent-500 hover:underline" rel="noopener noreferrer" target="_blank">Gartner — forecast of 25% drop in search volume (19/02/2024)</a> · <a href="https://techcrunch.com/2026/07/27/googles-ai-search-is-rapidly-becoming-the-default-new-data-shows/" className="text-accent-500 hover:underline" rel="noopener noreferrer" target="_blank">TechCrunch / Similarweb — AI Overviews in 43% of searches (07/2026)</a> · <a href="https://www.forrester.com/blogs/state-of-business-buying-ai-shapes-the-journey-but-trust-drives-decisions/" className="text-accent-500 hover:underline" rel="noopener noreferrer" target="_blank">Forrester — State of Business Buying 2026</a>
          </p>

          <h2 className="text-2xl font-bold text-primary-600">
            {isEn
              ? "Frequently asked questions about GEO and AI positioning"
              : "Questions fréquentes sur le GEO et le positionnement IA"}
          </h2>
          <div className="space-y-3">
            {FAQS.map((faq) => (
              <details key={faq.q} className="mw-faq group rounded-2xl bg-gray-50 ring-1 ring-gray-200 transition-all duration-300 open:bg-white open:ring-transparent open:shadow-[0_20px_45px_-25px_rgba(124,58,237,0.45)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-bold text-primary-700 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xl leading-none text-accent-500 ring-1 ring-gray-200 transition-all duration-300 group-open:rotate-45 group-open:bg-gradient-to-br group-open:from-[#7c3aed] group-open:to-accent-500 group-open:text-white group-open:ring-0" aria-hidden="true">+</span>
                </summary>
                <div className="mw-faq-body px-6 pb-6 text-gray-600 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>

          <p className="text-sm text-gray-500 pt-4">
            {isEn ? "Related service:" : "Service lié :"}{" "}
            <Link href={`/${lang}/${isEn ? "geo-generative-engine-optimization" : "geo-optimisation-moteurs-generatifs"}/`} className="text-accent-500 hover:underline">
              {isEn ? "GEO · AI Positioning" : "GEO · Positionnement IA"}
            </Link>
          </p>
        </div>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <Link href={`/${lang}/blog/`} className="text-accent-500 hover:text-accent-600 font-medium text-sm">
            ← {isEn ? "Back to blog" : "Retour au blog"}
          </Link>
        </nav>
      </article>

      <RelatedArticles currentSlug="why-appearing-in-chatgpt-gemini-matters-more-seo-2026" />
    </>
  );
}
