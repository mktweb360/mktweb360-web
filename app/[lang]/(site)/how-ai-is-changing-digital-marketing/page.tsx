import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ogImagesIntl } from "@/lib/og";
import { BlogBanner } from "@/components/BlogBanner";
import { alternatesFor } from "@/lib/i18n/routes";
import Link from "next/link";
import { AuthorByline } from "@/components/AuthorByline";
import { IntlArticleJsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    title: isEn
      ? "How AI Is Changing Digital Marketing Forever"
      : "Comment l'IA transforme le marketing digital",
    description: isEn
      ? "How AI is changing digital marketing: what it already does well, what it still cannot do, the new role of marketers and how to prepare your company."
      : "Comment l'IA transforme le marketing digital : ce qu'elle fait déjà bien, ses limites, le nouveau rôle des marketeurs et comment préparer votre entreprise.",
    alternates: alternatesFor(`/${lang}/how-ai-is-changing-digital-marketing/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/how-ai-is-changing-digital-marketing/`,
    },
    openGraph: {
      images: ogImagesIntl("how-ai-is-changing-digital-marketing"),
      title: isEn
        ? "How AI Is Changing Digital Marketing Forever | Mkt Web 360"
        : "Comment l'IA transforme le marketing digital pour toujours | Mkt Web 360",
      description: isEn
        ? "AI is no longer a trend in marketing: it is part of the infrastructure. What changes, what does not and what to do, with Google's official sources."
        : "L'IA n'est plus une tendance en marketing : elle fait partie de l'infrastructure. Ce qui change, ce qui ne change pas et que faire, avec les sources officielles de Google.",
    },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";

  const faqs = [
    {
      q: isEn
        ? "Will AI replace digital marketing professionals?"
        : "L'IA va-t-elle remplacer les professionnels du marketing digital ?",
      a: isEn
        ? "It will not replace them, but it will change what they do. Repetitive tasks will be increasingly automated. Those requiring strategic judgement, genuine creativity, understanding of the business context and human relationships will not. The marketing professional of the future combines business knowledge with AI literacy."
        : "Elle ne les remplacera pas, mais elle changera ce qu'ils font. Les tâches répétitives seront de plus en plus automatisées. Celles qui nécessitent un jugement stratégique, une créativité genuinement humaine, une compréhension du contexte commercial et des relations humaines ne le seront pas. Le professionnel du marketing de l'avenir combine connaissance des affaires et maîtrise de l'IA.",
    },
    {
      q: isEn
        ? "What budget should an SME dedicate to AI tools in 2026?"
        : "Quel budget une PME devrait-elle consacrer aux outils d'IA en 2026 ?",
      a: isEn
        ? "It depends on the tools and how you use them; many have free or paid plans, and prices change often, so check each provider's website. Start with one or two tools and measure the result. The most underestimated cost is not the licence but the time spent learning and setting up."
        : "Cela dépend des outils et de l'usage que vous en faites ; beaucoup ont une offre gratuite ou payante et les prix changent souvent : consultez le site de chaque fournisseur. Commencez par un ou deux outils et mesurez le résultat. Le coût le plus sous-estimé n'est pas la licence, mais le temps d'apprentissage et de paramétrage.",
    },
    {
      q: isEn
        ? "How do I know if an agency really uses AI or just claims to?"
        : "Comment savoir si une agence utilise vraiment l'IA ou le dit juste ?",
      a: isEn
        ? "Ask about their specific processes: what tools they use in each phase, how they document prompts and workflows, what results they specifically attribute to AI. An agency that genuinely uses AI can show you how it works, not just say they do it."
        : "Demandez leurs processus spécifiques : quels outils ils utilisent à chaque phase, comment ils documentent les prompts et les flux de travail, quels résultats ils attribuent spécifiquement à l'IA. Une agence qui utilise vraiment l'IA peut vous montrer comment ça fonctionne, pas seulement le dire.",
    },
    {
      q: isEn
        ? "Should an SME invest in its own AI or use SaaS tools?"
        : "Une PME devrait-elle investir dans sa propre IA ou utiliser des outils SaaS ?",
      a: isEn
        ? "For most SMEs, using ready-made tools is usually the sensible option. Building your own AI requires data, infrastructure and specialised staff that are rarely justified in a small company, though there are exceptions depending on the case."
        : "Pour la plupart des PME, utiliser des outils existants est généralement l'option raisonnable. Développer sa propre IA exige des données, une infrastructure et du personnel spécialisé rarement justifiés dans une petite entreprise, avec des exceptions selon le cas.",
    },
  ];

  return (
    <>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs
          crumbs={[
            { label: isEn ? "Home" : "Accueil", href: `/${lang}/` },
            { label: "Blog", href: `/${lang}/blog/` },
            {
              label: isEn
                ? "How AI changes digital marketing"
                : "Comment l'IA change le marketing digital",
            },
          ]}
        />

        <p className="text-sm text-accent-500 font-semibold mb-2">
          {isEn ? "AI & Marketing" : "IA & Marketing"}
        </p>
        <IntlArticleJsonLd lang={lang} slug="how-ai-is-changing-digital-marketing" headline={isEn ? "How AI is changing digital marketing forever" : "Comment l'IA est en train de transformer le marketing digital pour toujours"} image="/og-chatgpt-para-marketing-digital.jpg" />
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn
            ? "How AI is changing digital marketing forever"
            : "Comment l'IA est en train de transformer le marketing digital pour toujours"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn
            ? "AI is no longer a trend in marketing: it is part of the infrastructure. We analyse what changes, what does not change and what you need to do."
            : "L'IA n'est plus une tendance en marketing : elle fait partie de l'infrastructure. Nous analysons ce qui change, ce qui ne change pas et ce que vous devez faire."}
        </p>

        <section className="mb-10">
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "Discussing whether AI 'is going to change' marketing is already late: the change happened. What was once a tool some people tried is today the layer on which search, advertising, content creation and customer relationships all operate. The useful question is no longer whether to adopt it, but how to do so with sound judgement."
              : "Parler de si l'IA 'va changer' le marketing, c'est déjà trop tard : le changement a eu lieu. Ce qui était autrefois un outil que certains essayaient est aujourd'hui la couche sur laquelle fonctionnent la recherche, la publicité, la création de contenu et la relation client. La question utile n'est plus de savoir si on l'adopte, mais comment le faire avec discernement."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "The change that already happened: AI as marketing infrastructure"
              : "Le changement qui s'est déjà produit : l'IA comme infrastructure marketing"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "AI is no longer a channel or a campaign: it is present in search, in advertising and in the tools used to produce content. Google Search has AI features such as AI Overviews and AI Mode, and since 31 August 2026 Search Console offers every site a generative AI performance report. Advertising systems, for their part, increasingly automate bidding and targeting."
              : "L'IA n'est plus un canal ni une campagne : elle est présente dans la recherche, la publicité et les outils de production de contenu. La recherche Google propose des fonctions d'IA comme les AI Overviews et le mode IA, et depuis le 31 août 2026 la Search Console offre à tous les sites un rapport de performance d'IA générative. Les systèmes publicitaires, eux, automatisent de plus en plus les enchères et le ciblage."}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "One caveat: Google's official guide says optimising for these AI features is still, in essence, SEO — useful, original, well-organised content on indexed pages. There is no separate trick. We do not give a figure for how many marketing interactions are influenced by AI because we have not found a reliable, verifiable source for it."
              : "Une précision : le guide officiel de Google indique qu'optimiser pour ces fonctions d'IA reste, pour l'essentiel, du SEO — un contenu utile, original et bien organisé sur des pages indexées. Il n'y a pas d'astuce à part. Nous ne donnons pas de chiffre sur la part des interactions influencées par l'IA, faute de source fiable et vérifiable."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "What AI does well in marketing with real data"
              : "Ce que l'IA fait bien en marketing, avec des données réelles"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "AI is strong on three concrete fronts. The first is content production: it greatly speeds up drafts, texts and variations (always with human review). The second is data analysis, where it processes volumes that no human team could handle manually. The third is personalisation at scale, adapting messages to segments that were previously impossible to serve one-to-one."
              : "L'IA est efficace sur trois fronts concrets. Le premier est la production de contenu : elle accélère fortement brouillons, textes et variantes (toujours avec relecture humaine). Le deuxième est l'analyse de données, où elle traite des volumes qu'aucune équipe ne pourrait gérer à la main. Le troisième est la personnalisation à grande échelle, en adaptant les messages à des segments impossibles à servir un par un auparavant."}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "These three uses are the ones that give immediate return to an SME. To take advantage of them without spreading yourself too thin, it is worth relying on the AI tools that really work and discarding the rest."
              : "Ces trois utilisations sont celles qui donnent un retour immédiat à une PME. Pour en profiter sans se disperser, il vaut mieux s'appuyer sur les outils d'IA qui fonctionnent vraiment et écarter les autres."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "What AI still cannot do"
              : "Ce que l'IA ne peut pas encore faire"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "Against what changes, there is a core that remains: strategy, judgement, relationships and genuine creativity. AI does not decide your brand positioning, does not understand the particularities of your market the way someone who lives it every day does, nor does it build the trust that is generated between people."
              : "Face à ce qui change, il y a un noyau qui reste : la stratégie, le jugement, les relations et la créativité genuinement humaine. L'IA ne décide pas du positionnement de votre marque, ne comprend pas les particularités de votre marché comme quelqu'un qui le vit quotidiennement, et ne construit pas la confiance qui se génère entre les personnes."}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "Confusing speed with strategy is the most expensive mistake of this era. Producing a lot of mediocre content at great speed does not improve any business. AI amplifies what you already have: if the strategy is good, it multiplies it; if there is none, it multiplies the noise."
              : "Confondre vitesse et stratégie est l'erreur la plus coûteuse de cette période. Produire beaucoup de contenu médiocre à grande vitesse n'améliore aucune entreprise. L'IA amplifie ce que vous avez déjà : si la stratégie est bonne, elle la multiplie ; s'il n'y en a pas, elle multiplie le bruit."}
          </p>
        </section>

        <BlogBanner lang={lang} />

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "The new role of the marketing professional in the AI era"
              : "Le nouveau rôle du professionnel du marketing à l'ère de l'IA"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "The marketing professional does not disappear — they transform. Their value shifts from executing repetitive tasks towards directing, reviewing and providing judgement to what AI produces. AI literacy becomes a core competency, as important as knowing how to write or analyse data was a few years ago."
              : "Le professionnel du marketing ne disparaît pas — il se transforme. Sa valeur se déplace de l'exécution de tâches répétitives vers la direction, la révision et l'apport de discernement à ce que l'IA produit. La maîtrise de l'IA devient une compétence fondamentale, aussi importante que savoir rédiger ou analyser des données il y a quelques années."}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "The winning profile is the one that combines deep business knowledge with confidence in AI tools. This is where AI agents for marketing also come in, which delegate execution so that people can concentrate on making decisions."
              : "Le profil gagnant est celui qui combine une connaissance approfondie de l'entreprise avec une aisance dans les outils d'IA. C'est là qu'interviennent aussi les agents d'IA pour le marketing, qui délèguent l'exécution pour que les personnes se concentrent sur les décisions."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "How to prepare your company for marketing with AI"
              : "Comment préparer votre entreprise au marketing avec l'IA"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "Preparation does not start by buying tools, but by ordering what you already have. Define which repetitive tasks consume the most time, choose one or two tools to tackle them and set aside time for learning and set-up, usually the most underestimated cost. Plans and prices change often: always check each provider's own website before deciding."
              : "La préparation ne commence pas par l'achat d'outils, mais par la mise en ordre de l'existant. Définissez quelles tâches répétitives prennent le plus de temps, choisissez un ou deux outils pour les traiter et prévoyez du temps d'apprentissage et de paramétrage, souvent le coût le plus sous-estimé. Les offres et les prix changent souvent : consultez toujours le site de chaque fournisseur avant de décider."}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "One front that no business should neglect is visibility in generative engines. As people ask AI directly, appearing in its responses becomes as important as appearing on Google, and this is where AI positioning comes into play."
              : "Un front qu'aucune entreprise ne devrait négliger est la visibilité dans les moteurs génératifs. À mesure que les gens interrogent directement l'IA, apparaître dans ses réponses devient aussi important qu'apparaître sur Google, et c'est là qu'intervient le positionnement dans l'IA."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "Starting with judgement, without rushing"
              : "Commencer avec discernement, sans précipitation"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "There is no need to chase every novelty. AI tools are increasingly accessible, so the advantage is not in owning the tool but in knowing what you use it for, how you review what it produces and how you connect it to your commercial strategy."
              : "Inutile de courir après chaque nouveauté. Les outils d'IA sont de plus en plus accessibles : l'avantage n'est pas de posséder l'outil, mais de savoir à quoi il sert, comment vous relisez ce qu'il produit et comment vous le reliez à votre stratégie commerciale."}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "A good starting point is to test one specific task for a month, measure whether it saves time or improves a result, and only then expand. What is not measured cannot be defended."
              : "Un bon point de départ est de tester une tâche précise pendant un mois, de mesurer si elle fait gagner du temps ou améliore un résultat, puis d'étendre. Ce qui n'est pas mesuré ne peut pas être défendu."}
          </p>
        </section>

        <p className="text-sm text-gray-500 mb-6">
          {isEn
            ? <>Sources: <a href="https://developers.google.com/search/docs/appearance/ai-features" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central: AI features and your website</a> · <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central: AI optimization guide</a> · <a href="https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Generative AI performance reports in Search Console</a>.</>
            : <>Sources : <a href="https://developers.google.com/search/docs/appearance/ai-features" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central : fonctions d&apos;IA et votre site</a> · <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central : guide d&apos;optimisation pour l&apos;IA</a> · <a href="https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Rapports de performance d&apos;IA générative dans la Search Console</a>.</>}
        </p>

        <div className="mw-skin-cta text-white rounded-3xl p-8 mb-10 text-center">
          <h2 className="text-2xl font-bold mb-3">
            {isEn
              ? "Prepare your business for marketing with AI"
              : "Préparez votre entreprise au marketing avec l'IA"}
          </h2>
          <p className="text-primary-200 mb-6">
            {isEn
              ? "At Mkt Web 360 we help SMEs and freelancers integrate AI into their digital strategy with sound judgement, starting with what genuinely adds value to their business."
              : "Chez Mkt Web 360, nous aidons les PME et indépendants à intégrer l'IA dans leur stratégie digitale avec discernement, en commençant par ce qui apporte vraiment de la valeur à leur activité."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${lang}/contact/`}
              className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors"
            >
              {isEn ? "Talk to a specialist" : "Parler à un spécialiste"}
            </Link>
            <Link
              href={`/${lang}/geo-ai-positioning-chatgpt-businesses/`}
              className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              {isEn ? "See AI positioning" : "Voir le positionnement IA"}
            </Link>
          </div>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn ? "Frequently asked questions" : "Questions fréquentes"}
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="mw-faq group rounded-2xl bg-gray-50 ring-1 ring-gray-200 transition-all duration-300 open:bg-white open:ring-transparent open:shadow-[0_20px_45px_-25px_rgba(124,58,237,0.45)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-bold text-primary-700 [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="text-accent-500 group-open:rotate-180 transition-transform">
                    ▾
                  </span>
                </summary>
                <div className="mw-faq-body px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        <nav className="mt-12 pt-8 border-t border-gray-200">
          <Link
            href={`/${lang}/blog/`}
            className="text-accent-500 hover:text-accent-600 font-medium text-sm"
          >
            {isEn ? "← Back to blog" : "← Retour au blog"}
          </Link>
        </nav>
      </div>
    </>
  );
}
