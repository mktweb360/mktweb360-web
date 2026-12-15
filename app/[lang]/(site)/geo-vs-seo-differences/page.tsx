import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedArticles } from "@/components/RelatedArticles";
import { ContactForm } from "@/components/ContactForm";
import { BlogBanner } from "@/components/BlogBanner";
import { alternatesFor, langSlug } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { autorSchema } from "@/lib/autor";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    title: isEn
      ? "GEO vs SEO: Differences and How to Combine"
      : "GEO vs SEO : différences et comment combiner",
    description: isEn
      ? "GEO vs SEO: the key differences between ranking in Google and being cited by ChatGPT, Perplexity and Gemini, and how to prioritise both by business type."
      : "GEO vs SEO : ce qui distingue le référencement sur Google de la citation par ChatGPT, Perplexity et Gemini, et comment prioriser les deux selon votre secteur.",
    alternates: alternatesFor(`/${lang}/geo-vs-seo-differences/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/geo-vs-seo-differences/`,
    },
    openGraph: {
      title: isEn
        ? "GEO vs SEO: Differences and How to Use Them Together | Mkt Web 360"
        : "GEO vs SEO : Différences et Comment les Utiliser Ensemble | Mkt Web 360",
      description: isEn
        ? "GEO vs SEO: the key differences between ranking in Google and being cited by ChatGPT, Perplexity and Gemini, and how to prioritise both by business type."
        : "GEO vs SEO : ce qui distingue le référencement sur Google de la citation par ChatGPT, Perplexity et Gemini, et comment prioriser les deux selon votre secteur.",
      url: `https://www.mktweb360.com/${lang}/geo-vs-seo-differences/`,
      images: [{ url: "https://www.mktweb360.com/og-geo-vs-seo-diferencias.jpg", width: 1200, height: 630 }],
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
      ? "GEO vs SEO: Differences and How to Combine"
      : "GEO vs SEO : différences et comment combiner",
    description: isEn
      ? "GEO vs SEO: the key differences between ranking in Google and being cited by ChatGPT, Perplexity and Gemini, and how to prioritise both by business type."
      : "GEO vs SEO : ce qui distingue le référencement sur Google de la citation par ChatGPT, Perplexity et Gemini, et comment prioriser les deux selon votre secteur.",
    author: autorSchema(lang),
    publisher: {
      "@type": "Organization",
      "@id": "https://www.mktweb360.com/#organization",
      name: "Mkt Web 360 SLU",
      logo: { "@type": "ImageObject", url: "https://www.mktweb360.com/logo.png" },
    },
    datePublished: "2026-06-13",
    dateModified: "2026-12-15",
    image: "https://www.mktweb360.com/og-geo-vs-seo-diferencias.jpg",
    url: `https://www.mktweb360.com/${lang}/geo-vs-seo-differences/`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `https://www.mktweb360.com/${lang}/geo-vs-seo-differences/` },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />

      <div className="max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs
          crumbs={[
            { label: isEn ? "Home" : "Accueil", href: `/${lang}/` },
            { label: "Blog", href: `/${lang}/blog/` },
            { label: isEn ? "GEO vs SEO differences" : "Différences GEO vs SEO" },
          ]}
        />
        <p className="text-sm text-accent-500 font-semibold mb-2">
          {isEn ? "AI · Strategy" : "IA · Stratégie"}
        </p>
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn
            ? "GEO vs SEO: key differences and how to combine both strategies"
            : "GEO vs SEO : différences clés et comment combiner les deux stratégies"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn ? (
            <>
              <Link href={`/${lang}/${langSlug(lang, "seo-web-positioning")}/`} className="text-accent-500 hover:underline">
                SEO optimises your presence in Google
              </Link>
              . GEO (Generative Engine Optimization) optimises your presence in ChatGPT, Perplexity and Gemini. They are
              not alternatives — they complement each other. But they require different approaches that are worth
              understanding.
            </>
          ) : (
            <>
              <Link href={`/${lang}/${langSlug(lang, "seo-web-positioning")}/`} className="text-accent-500 hover:underline">
                Le SEO optimise votre présence sur Google
              </Link>
              . Le GEO (Generative Engine Optimization) optimise votre présence sur ChatGPT, Perplexity et Gemini. Ils
              ne sont pas exclusifs — ils se complètent. Mais ils nécessitent des approches différentes qui méritent
              d&apos;être comprises.
            </>
          )}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'What Google says: optimizing for its AI features is still SEO' : "Ce que dit Google : optimiser pour ses fonctions d'IA reste du SEO"}
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? <>It is best to start with what is documented. In its <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">guide on optimizing for AI features</a> (updated 2 December 2026), Google states that optimizing for AI Overviews and AI Mode is still SEO, because those features rely on its usual ranking and quality systems. On the terms AEO and GEO, the guide treats them as SEO work and recommends checking third-party services that offer them carefully.</> : <>Il vaut mieux commencer par ce qui est documenté. Dans son <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">guide sur l&apos;optimisation pour les fonctions d&apos;IA</a> (mis à jour le 2 décembre 2026), Google affirme qu&apos;optimiser pour les AI Overviews et AI Mode reste du SEO, car ces fonctions s&apos;appuient sur ses systèmes habituels de classement et de qualité. À propos des termes AEO et GEO, le guide les traite comme du travail SEO et recommande d&apos;examiner avec soin les services tiers qui les proposent.</>}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? "Several practical consequences follow. No llms.txt file or special markup is needed for Google Search to consider you. There is no need to split content into chunks or aim for an ideal length. There is no specific schema for generative AI either, although structured data still helps with rich results. And creating many pages to cover every variant of a question in order to manipulate results or AI answers violates Google's scaled content abuse policy: more pages do not make a site better." : "Plusieurs conséquences pratiques en découlent. Aucun fichier llms.txt ni balisage spécial n'est nécessaire pour que Google Search vous prenne en compte. Il n'y a pas à découper le contenu en fragments ni à viser une longueur idéale. Il n'existe pas non plus de schema spécifique à l'IA générative, même si les données structurées aident toujours pour les résultats enrichis. Et créer de nombreuses pages pour couvrir chaque variante d'une question afin de manipuler les résultats ou les réponses IA enfreint la politique de Google sur le contenu produit à grande échelle : plus de pages ne rendent pas un site meilleur."}
        </p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'What is still SEO' : 'Ce qui reste du SEO'}
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? 'SEO is still the work of making a website crawlable and indexable, with useful, original, people-first content, accurate and up-to-date information, a clear structure and good page experience. Google also recommends reducing duplicate content. None of this has expired with AI: it is exactly what its guide points to as the base for appearing in generative features too.' : "Le SEO reste le travail de rendre un site explorable et indexable, avec un contenu utile, original et pensé pour les personnes, des informations exactes et à jour, une structure claire et une bonne expérience de page. Google recommande aussi de réduire le contenu dupliqué. Rien de tout cela n'a expiré avec l'IA : c'est précisément ce que son guide indique comme base pour apparaître aussi dans les fonctions génératives."}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? 'What has changed is the shape of the answer for some informational queries, with a generated summary before the links. That may affect how many clicks each result gets, something worth measuring with your own data rather than assuming.' : "Ce qui a changé, c'est la forme de la réponse pour certaines requêtes informatives, avec un résumé généré avant les liens. Cela peut affecter le nombre de clics de chaque résultat, ce qu'il vaut mieux mesurer avec vos propres données plutôt que de le supposer."}
        </p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'What we mean by GEO, and where the unconfirmed part begins' : "Ce que nous entendons par GEO, et où commence ce qui n'est pas confirmé"}
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? "We use GEO (Generative Engine Optimization) for the work of getting a brand understood, cited and recommended in the answers of assistants such as ChatGPT, Perplexity, Claude or Gemini, as well as Google's summaries. Part of it is the same as SEO. Another part is specific to each assistant, and there we have to be careful: the criteria ChatGPT, Perplexity or others use to choose sources are not fully public, and nobody outside them can guarantee that a specific tactic will trigger a mention." : "Nous utilisons GEO (Generative Engine Optimization) pour le travail visant à ce qu'une marque soit comprise, citée et recommandée dans les réponses d'assistants comme ChatGPT, Perplexity, Claude ou Gemini, ainsi que dans les résumés de Google. Une partie est identique au SEO. Une autre est propre à chaque assistant, et là il faut rester prudent : les critères que ChatGPT, Perplexity ou d'autres utilisent pour choisir leurs sources ne sont pas entièrement publics, et personne en dehors d'eux ne peut garantir qu'une tactique précise déclenchera une mention."}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? "What we can do on solid ground is work on what Google documents and what can be checked: that the site is crawlable by the search and assistant bots you want to see you (controlled in the robots.txt file), that important content is in the HTML the server delivers and not loaded only through JavaScript, that the brand has a clear, consistent identity (name, services, location, profiles), and that pages answer your customers' real questions precisely and with verifiable data." : "Ce que nous pouvons faire sur des bases solides, c'est travailler ce que Google documente et ce qui peut se vérifier : que le site soit explorable par les robots de recherche et d'assistants que vous voulez voir passer (ce qui se contrôle dans le fichier robots.txt), que le contenu important soit dans le HTML que délivre le serveur et pas seulement chargé en JavaScript, que la marque ait une identité claire et cohérente (nom, services, lieu, profils) et que les pages répondent avec précision et avec des données vérifiables aux vraies questions de vos clients."}
        </p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'The differences we can state' : 'Les différences que nous pouvons affirmer'}
        </h2>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-2">
          <li>{isEn ? <><strong>Where it is measured.</strong> SEO is measured with positions, impressions, clicks and traffic in Search Console and GA4. Google says its generative AI performance report in Search Console lets you review CTR and impression share. In other assistants measurement is harder: many answers generate no trackable click, and it is usually measured with repeated test queries, with the limitations that implies.</> : <><strong>Où l&apos;on mesure.</strong> Le SEO se mesure avec positions, impressions, clics et trafic dans Search Console et GA4. Google indique que son rapport de performance des fonctions d&apos;IA générative dans Search Console permet de consulter le CTR et la part d&apos;impressions. Dans les autres assistants, la mesure est plus difficile : beaucoup de réponses ne génèrent aucun clic traçable, et on mesure en général avec des requêtes de test répétées, avec les limites que cela implique.</>}</li>
          <li>{isEn ? <><strong>Where you compete.</strong> A results list has several positions; a generated answer usually cites few sources. That is why clarity and accuracy of content weigh so much.</> : <><strong>Où l&apos;on est en concurrence.</strong> Une liste de résultats compte plusieurs positions ; une réponse générée cite en général peu de sources. D&apos;où le poids de la clarté et de l&apos;exactitude du contenu.</>}</li>
          <li>{isEn ? <><strong>Timelines.</strong> Neither SEO nor GEO has guaranteed timelines. Our guidance for SEO is 3 to 6 months to see first results and 6 to 12 months to consolidate them, with no guarantee of positions.</> : <><strong>Délais.</strong> Ni le SEO ni le GEO n&apos;ont de délais garantis. Notre indication pour le SEO est de 3 à 6 mois pour voir les premiers résultats et de 6 à 12 mois pour les consolider, sans garantie de positions.</>}</li>
          <li>{isEn ? <><strong>Backlinks and mentions.</strong> Links and mentions in reliable media are a useful credibility signal in both cases, but they are earned through press and content worth citing, not bought links (see our guide to <Link href={`/${lang}/${langSlug(lang, "link-building-for-smes")}/`} className="text-accent-500 hover:underline">link building for SMEs</Link>).</> : <><strong>Backlinks et mentions.</strong> Les liens et les mentions dans des médias fiables sont un signal de crédibilité utile dans les deux cas, mais ils s&apos;obtiennent par la presse et un contenu qui mérite d&apos;être cité, pas par des liens achetés (voir notre guide sur le <Link href={`/${lang}/${langSlug(lang, "link-building-for-smes")}/`} className="text-accent-500 hover:underline">link building pour PME</Link>).</>}</li>
        </ul>
        <BlogBanner variant="geo" lang={lang} />

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'How to combine them in practice' : 'Comment les combiner en pratique'}
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? 'They are not alternative strategies. The base is the same: a crawlable, fast website with original, useful content and a clear brand identity. On that base, SEO adds keyword, structure and link work to rank specific pages, and GEO adds checking how assistants describe you, correcting what they get wrong, and content designed to answer specific questions accurately.' : "Ce ne sont pas des stratégies alternatives. La base est la même : un site explorable, rapide, avec un contenu original et utile et une identité de marque claire. Sur cette base, le SEO ajoute le travail de mots-clés, de structure et de liens pour positionner des pages précises, et le GEO ajoute la vérification de la façon dont les assistants vous décrivent, la correction de ce qu'ils disent de travers et un contenu conçu pour répondre avec exactitude à des questions précises."}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? 'A warning that applies to both: do not multiply near-identical pages to cover every variant of a question. Google treats that as scaled content and it also dilutes the site. One well-made page per search intent is better.' : "Un avertissement valable pour les deux : ne multipliez pas les pages quasi identiques pour couvrir chaque variante d'une question. Google y voit du contenu produit à grande échelle et cela dilue en plus le site. Mieux vaut une page bien faite par intention de recherche."}
        </p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'Where to start by business type' : "Par où commencer selon le type d'entreprise"}
        </h2>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-2">
          <li>{isEn ? <><strong>Local business:</strong> <Link href={`/${lang}/${langSlug(lang, "local-seo-for-service-businesses")}/`} className="text-accent-500 hover:underline">local SEO</Link> and the Google Business Profile listing remain the priority, because that is where much of the visibility on Google and Maps is decided.</> : <><strong>Entreprise locale :</strong> le <Link href={`/${lang}/${langSlug(lang, "local-seo-for-service-businesses")}/`} className="text-accent-500 hover:underline">SEO local</Link> et la fiche Google Business Profile restent la priorité, car c&apos;est là que se joue une grande partie de la visibilité sur Google et Maps.</>}</li>
          <li>{isEn ? <><strong>Ecommerce:</strong> well-built product and category pages; GEO comes after, for comparison queries where assistants already answer.</> : <><strong>E-commerce :</strong> des fiches produits et catégories bien travaillées ; le GEO vient ensuite, pour les requêtes de comparaison où les assistants répondent déjà.</>}</li>
          <li>{isEn ? <><strong>Professional services and B2B:</strong> content that answers the research questions your customers ask precisely, and a consistent brand identity across all channels.</> : <><strong>Services professionnels et B2B :</strong> un contenu qui répond avec précision aux questions de recherche de vos clients, et une identité de marque cohérente sur tous les canaux.</>}</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? <>To find out how Google and assistants see you today, start with a <Link href={`/${lang}/${langSlug(lang, "digital-audit")}/`} className="text-accent-500 hover:underline">digital audit</Link> or ask us for a free diagnosis. For the service in detail, see <Link href={`/${lang}/${langSlug(lang, "geo-generative-engine-optimization")}/`} className="text-accent-500 hover:underline">GEO: AI positioning</Link>.</> : <>Pour savoir comment Google et les assistants vous voient aujourd&apos;hui, commencez par un <Link href={`/${lang}/${langSlug(lang, "digital-audit")}/`} className="text-accent-500 hover:underline">audit digital</Link> ou demandez-nous un diagnostic gratuit. Pour le détail du service, consultez <Link href={`/${lang}/${langSlug(lang, "geo-generative-engine-optimization")}/`} className="text-accent-500 hover:underline">GEO : positionnement IA</Link>.</>}
        </p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'Sources' : 'Sources'}
        </h2>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
          <li><a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central: optimizing your website for generative AI features (2026-12-02)</a></li>
        </ul>

        <section className="mw-skin-cta text-white rounded-3xl p-8 mt-12">
          <h2 className="text-2xl font-bold mb-4">
            {isEn ? "Need help with your digital marketing?" : "Besoin d'aide avec votre marketing digital ?"}
          </h2>
          <p className="text-primary-200 mb-6">
            {isEn
              ? "Tell us about your project and we'll get back to you within 24 hours."
              : "Parlez-nous de votre projet et nous vous répondrons dans les 24 heures."}
          </p>
          <div className="rounded-3xl bg-white p-6 sm:p-8 text-gray-900 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
            <ContactForm lang={lang} />
          </div>
        </section>
      </div>

      <RelatedArticles category={isEn ? "AI · Strategy" : "IA · Stratégie"} />
    </>
  );
}
