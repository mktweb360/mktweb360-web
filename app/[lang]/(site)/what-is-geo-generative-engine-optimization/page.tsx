import { Breadcrumbs } from "@/components/Breadcrumbs";
import { openGraphIntl } from "@/lib/og";
import { ContactForm } from "@/components/ContactForm";
import { BlogBanner } from "@/components/BlogBanner";
import { RelatedArticles } from "@/components/RelatedArticles";
import Link from "next/link";
import { alternatesFor, langSlug } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { IntlArticleJsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    title: isEn
      ? "What Is GEO (Generative Engine Optimization)?"
      : "Le GEO (Generative Engine Optimization)",
    description: isEn
      ? "GEO: what it is, how it works and why optimising your presence to appear in ChatGPT, Perplexity and Gemini is the new frontier of SEO."
      : "Qu'est-ce que le GEO : le fonctionnement des moteurs génératifs, ce qui le distingue du SEO et comment préparer votre site aux réponses de ChatGPT et Gemini.",
    openGraph: openGraphIntl(lang, "what-is-geo-generative-engine-optimization"),
    alternates: alternatesFor(`/${lang}/${lang === "en" ? "what-is-geo-generative-engine-optimization" : "qu-est-ce-que-le-geo"}/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/${lang === "en" ? "what-is-geo-generative-engine-optimization" : "qu-est-ce-que-le-geo"}/`,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";

  return (
    <>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs
          crumbs={[
            { label: isEn ? "Home" : "Accueil", href: `/${lang}/` },
            { label: "Blog", href: `/${lang}/blog/` },
            { label: isEn ? "What is GEO" : "Qu'est-ce que le GEO" },
          ]}
        />
        <p className="text-sm text-accent-500 font-semibold mb-2">AI · Strategy</p>
        <IntlArticleJsonLd lang={lang} slug="what-is-geo-generative-engine-optimization" headline={isEn ? "What is GEO and why it matters more than SEO in 2025" : "Qu'est-ce que le GEO et pourquoi il est plus important que le SEO en 2025"} image="/og-que-es-geo-generative-engine-optimization.jpg" />
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn
            ? "What is GEO and why it matters more than SEO in 2025"
            : "Qu'est-ce que le GEO et pourquoi il est plus important que le SEO en 2025"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn
            ? "GEO (Generative Engine Optimization) is the discipline of optimising your digital presence to appear in the responses of AI models like ChatGPT, Perplexity, Gemini and Claude. This guide explains what it is, how it works and how to get started."
            : "Le GEO (Generative Engine Optimization) est la discipline d'optimisation de votre présence numérique pour apparaître dans les réponses des modèles d'IA comme ChatGPT, Perplexity, Gemini et Claude. Ce guide explique ce que c'est, comment ça fonctionne et comment commencer."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'What GEO is' : "Qu'est-ce que le GEO"}
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? 'GEO (Generative Engine Optimization) is the work of getting a brand, business or expert understood, cited and recommended in the answers given by AI assistants such as ChatGPT, Perplexity, Claude or Gemini, and in summaries generated inside search engines. It resembles SEO at the base and differs in where the result appears: instead of a list of links, a written answer with few cited sources.' : "Le GEO (Generative Engine Optimization) est le travail visant à ce qu'une marque, une entreprise ou un expert soit compris, cité et recommandé dans les réponses des assistants IA comme ChatGPT, Perplexity, Claude ou Gemini, et dans les résumés générés au sein des moteurs de recherche. Il ressemble au SEO sur la base et s'en distingue par l'endroit où apparaît le résultat : au lieu d'une liste de liens, une réponse rédigée citant peu de sources."}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? <>To understand the differences and when each one fits, read our comparison of <Link href={`/${lang}/${langSlug(lang, "geo-vs-seo-differences")}/`} className="text-accent-500 hover:underline">GEO and SEO</Link>.</> : <>Pour comprendre les différences et savoir quand chacun convient, lisez notre comparaison du <Link href={`/${lang}/${langSlug(lang, "geo-vs-seo-differences")}/`} className="text-accent-500 hover:underline">GEO et du SEO</Link>.</>}
        </p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'What is confirmed and what is not' : "Ce qui est confirmé et ce qui ne l'est pas"}
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? <>Two levels must be kept clearly apart. On Google&apos;s side, its <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">guide on optimizing for AI features</a> (updated 2 December 2026) says optimizing for AI Overviews and AI Mode is SEO: the same quality and ranking systems. It does not ask for llms.txt, special markup or splitting content into chunks. On the side of other assistants, the criteria they use to choose or cite sources are not fully public and they change. Anyone who assures you that a specific tactic triggers mentions in ChatGPT or Perplexity is claiming something that cannot be demonstrated from the outside.</> : <>Il faut bien séparer deux niveaux. Du côté de Google, son <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">guide sur l&apos;optimisation pour les fonctions d&apos;IA</a> (mis à jour le 2 décembre 2026) indique qu&apos;optimiser pour les AI Overviews et AI Mode relève du SEO : les mêmes systèmes de qualité et de classement. Il ne demande ni llms.txt, ni balisage spécial, ni découpage du contenu en fragments. Du côté des autres assistants, les critères qu&apos;ils utilisent pour choisir ou citer leurs sources ne sont pas entièrement publics et changent. Quiconque vous assure qu&apos;une tactique précise déclenche des mentions dans ChatGPT ou Perplexity affirme quelque chose qui ne peut se démontrer de l&apos;extérieur.</>}
        </p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'What can be worked on with solid grounds' : 'Ce qui peut se travailler sur des bases solides'}
        </h2>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-2">
          <li>{isEn ? <><strong>Letting the bots see you.</strong> The robots.txt file controls which search and assistant crawlers can access your site. Blocking them by mistake reduces visibility on that platform.</> : <><strong>Laisser les robots vous voir.</strong> Le fichier robots.txt contrôle quels robots de recherche et d&apos;assistants peuvent accéder à votre site. Les bloquer par erreur réduit la visibilité sur cette plateforme.</>}</li>
          <li>{isEn ? <><strong>Content in the server HTML.</strong> If prices, services or FAQs are only loaded with JavaScript, some automated readers do not see them.</> : <><strong>Contenu dans le HTML du serveur.</strong> Si les prix, services ou FAQ ne se chargent qu&apos;avec JavaScript, certains lecteurs automatiques ne les voient pas.</>}</li>
          <li>{isEn ? <><strong>Content that answers precisely.</strong> Pages that answer your customers&apos; real questions directly and verifiably, with data you can back up and no unsourced figures.</> : <><strong>Un contenu qui répond avec précision.</strong> Des pages qui répondent directement et de façon vérifiable aux vraies questions de vos clients, avec des données que vous pouvez étayer et sans chiffres sans source.</>}</li>
          <li>{isEn ? <><strong>A clear, consistent brand identity:</strong> the same name, services, location and profiles on your site, on Google Business Profile and in reliable directories.</> : <><strong>Une identité de marque claire et cohérente :</strong> mêmes nom, services, lieu et profils sur votre site, sur Google Business Profile et dans des annuaires fiables.</>}</li>
          <li>{isEn ? <><strong>Real external credibility:</strong> mentions in media and trade publications earned on merit, not by paying for links (see <Link href={`/${lang}/${langSlug(lang, "link-building-for-smes")}/`} className="text-accent-500 hover:underline">link building for SMEs</Link>).</> : <><strong>Une crédibilité externe réelle :</strong> des mentions dans des médias et publications sectorielles obtenues au mérite, pas en payant des liens (voir le <Link href={`/${lang}/${langSlug(lang, "link-building-for-smes")}/`} className="text-accent-500 hover:underline">link building pour PME</Link>).</>}</li>
          <li>{isEn ? <><strong>Correct structured data,</strong> with the same text the user sees. There is no specific schema for generative AI, but it helps search engines understand the page and obtain rich results.</> : <><strong>Des données structurées correctes,</strong> avec le même texte que voit l&apos;utilisateur. Il n&apos;existe pas de schema spécifique à l&apos;IA générative, mais elles aident les moteurs à comprendre la page et à obtenir des résultats enrichis.</>}</li>
        </ul>
        <BlogBanner variant="geo" lang={lang} />

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'About llms.txt' : 'À propos de llms.txt'}
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? 'llms.txt is a file with an orienting description of the site meant for AI systems. Google has said its search engine does not use it. It does not control crawler access or guarantee indexing or citation, so we do not offer it as a results service. Creating it for other services does no harm, but it does not replace the work above.' : "llms.txt est un fichier avec une description indicative du site destinée aux systèmes d'IA. Google a indiqué que son moteur de recherche ne l'utilise pas. Il ne contrôle pas l'accès des robots ni ne garantit l'indexation ou la citation ; nous ne le proposons donc pas comme service de résultat. Le créer pour d'autres services ne fait pas de mal, mais il ne remplace pas le travail ci-dessus."}
        </p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'How to check your starting point' : 'Comment vérifier votre point de départ'}
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? 'A simple first diagnosis is to ask several assistants about your sector and area (“which companies would you recommend for [your service]?”) and note whether you appear, how they describe you and which sources they cite. It is not a scientific measurement: answers vary between queries and between days, so it is worth repeating and saving the results with dates. For your website on Google, look in Search Console at the generative AI performance report, which according to Google lets you review CTR and impression share. Paid monitoring tools also exist; before hiring one, check exactly what it measures and how.' : "Un premier diagnostic simple consiste à demander à plusieurs assistants à propos de votre secteur et de votre zone (« quelles entreprises recommanderiez-vous pour [votre service] ? ») et à noter si vous apparaissez, comment ils vous décrivent et quelles sources ils citent. Ce n'est pas une mesure scientifique : les réponses varient d'une requête à l'autre et d'un jour à l'autre ; il faut donc répéter et conserver les résultats avec leur date. Pour votre site sur Google, consultez dans Search Console le rapport de performance des fonctions d'IA générative, qui permet selon Google de consulter le CTR et la part d'impressions. Il existe aussi des outils de suivi payants ; avant d'en choisir un, vérifiez ce qu'il mesure exactement et comment."}
        </p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'An honest limit' : 'Une limite honnête'}
        </h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? 'Doing this work well improves the base of your visibility, but neither Google nor any assistant guarantees a mention. The reasonable approach is to measure your progress with your own data and not to promise positions or citations.' : "Bien faire ce travail améliore la base de votre visibilité, mais ni Google ni aucun assistant ne garantit une mention. L'approche raisonnable consiste à mesurer votre évolution avec vos propres données et à ne promettre ni positions ni citations."}
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? <>To find out how Google and assistants see you today, ask for a free diagnosis or see <Link href={`/${lang}/${langSlug(lang, "geo-generative-engine-optimization")}/`} className="text-accent-500 hover:underline">our GEO service</Link>.</> : <>Pour savoir comment Google et les assistants vous voient aujourd&apos;hui, demandez un diagnostic gratuit ou consultez <Link href={`/${lang}/${langSlug(lang, "geo-generative-engine-optimization")}/`} className="text-accent-500 hover:underline">notre service GEO</Link>.</>}
        </p>
        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? 'Sources' : 'Sources'}
        </h2>
        <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
          <li><a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central: optimizing your website for generative AI features (2026-12-02)</a></li>
        </ul>

        <section className="mw-skin-cta text-white rounded-3xl p-8 mt-12">
          <h2 className="text-2xl font-bold mb-4">
            {isEn
              ? "Need help with your digital marketing?"
              : "Besoin d'aide avec votre marketing digital ?"}
          </h2>
          <p className="text-primary-200 mb-6">
            {isEn
              ? "Tell us about your project and we'll get back to you within 24 hours."
              : "Parlez-nous de votre projet et nous vous répondrons dans les 24 heures."}
          </p>
          <div className="rounded-3xl bg-white p-6 sm:p-8 text-gray-900 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
            <ContactForm formType={`blog-${lang}`} />
          </div>
        </section>
      </div>
      <RelatedArticles category="AI · Strategy" />
    </>
  );
}
