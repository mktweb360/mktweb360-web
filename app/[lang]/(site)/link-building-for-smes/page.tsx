import { Breadcrumbs } from "@/components/Breadcrumbs";
import { openGraphIntl } from "@/lib/og";
import { ContactForm } from "@/components/ContactForm";
import { BlogBanner } from "@/components/BlogBanner";
import { RelatedArticles } from "@/components/RelatedArticles";
import { alternatesFor } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { IntlArticleJsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    title: isEn ? "Link Building for SMEs: Safe Quality Links" : "Link building pour PME : liens de qualité",
    description: isEn ? "Link building strategies that work for SMEs. How to get quality backlinks without risking a Google penalty or wasting budget on low-quality links." : "Link building pour PME : quels liens aident et lesquels nuisent, des stratégies sûres pour obtenir des backlinks de qualité et les erreurs qui pénalisent.",
    openGraph: openGraphIntl(lang, "link-building-for-smes"),
    alternates: alternatesFor(`/${lang}/link-building-for-smes/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/link-building-for-smes/`,
    },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  return (
    <>
      <div className="max-w-3xl mx-auto px-4 py-12">
        <Breadcrumbs crumbs={[
          { label: isEn ? "Home" : "Accueil", href: `/${lang}/` },
          { label: "Blog", href: `/${lang}/blog/` },
          { label: isEn ? "Link building SMEs" : "Link building PME" },
        ]} />
        <p className="text-sm text-accent-500 font-semibold mb-2">SEO</p>
        <IntlArticleJsonLd lang={lang} slug="link-building-for-smes" headline={isEn ? "Link building for SMEs: how to get quality links without risking your domain" : "Link building pour PME : comment obtenir des liens de qualité sans risquer votre domaine"} image="/og-link-building-pymes.jpg" />
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn ? "Link building for SMEs: how to get quality links without risking your domain" : "Link building pour PME : comment obtenir des liens de qualité sans risquer votre domaine"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn ? "Links from other websites remain one of Google's most important ranking signals. This guide explains how SMEs can build quality backlinks safely, without risking penalties." : "Les liens d'autres sites web restent l'un des signaux de classement les plus importants de Google. Ce guide explique comment les PME peuvent construire des backlinks de qualité en toute sécurité, sans risquer de pénalités."}
        </p>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn ? 'What Google says about links (and what nobody can promise you)' : 'Ce que dit Google sur les liens (et ce que personne ne peut vous promettre)'}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? "Links from other websites to yours are still a signal search engines take into account, which is why there is so much business around them. But no provider can guarantee you a position or a specific SEO effect. What is in writing are the rules: Google's spam policies define link spam as creating links mainly to manipulate rankings." : "Les liens d'autres sites vers le vôtre restent un signal que les moteurs de recherche prennent en compte, d'où le grand nombre d'offres autour d'eux. Mais aucun prestataire ne peut vous garantir une position ni un effet SEO précis. Ce qui est écrit, ce sont les règles : les politiques anti-spam de Google définissent le spam de liens comme la création de liens dans le but principal de manipuler le classement."}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? "Examples Google cites include buying or selling links for ranking (also in exchange for goods or services), excessive link exchanges of the “link to me and I'll link to you” kind, sponsored articles with links that pass ranking credit, and low-quality directories. Google's documentation also states that buying or selling links as advertising or sponsorship is not a violation if the link is marked with rel=“sponsored” or rel=“nofollow”." : "Parmi les exemples cités par Google : acheter ou vendre des liens pour le classement (aussi en échange de biens ou de services), les échanges de liens excessifs du type « liez-moi et je vous lie », les articles sponsorisés dont les liens transmettent du crédit de classement et les annuaires de faible qualité. La documentation de Google précise aussi qu'acheter ou vendre des liens comme publicité ou parrainage n'est pas une infraction si le lien porte rel=“sponsored” ou rel=“nofollow”."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn ? 'How we handle links at Mkt Web 360' : 'Comment nous traitons les liens chez Mkt Web 360'}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? 'Before talking about links, we ask what the client wants them for, because different tools serve different goals:' : 'Avant de parler de liens, nous demandons à quoi le client les destine, car des outils différents servent des objectifs différents :'}
          </p>
          <ul className="list-disc pl-6 text-gray-600 mb-4 leading-relaxed space-y-2">
            <li>{isEn ? <><strong>To rank on Google:</strong> we do not buy links as an SEO action, because Google can penalise it. We aim for mentions that a newsroom decides to publish on its own.</> : <><strong>Pour se positionner sur Google :</strong> nous n&apos;achetons pas de liens comme action SEO, car Google peut le pénaliser. Nous visons des mentions qu&apos;une rédaction décide de publier d&apos;elle-même.</>}</li>
            <li>{isEn ? <><strong>For referral traffic or visibility of a specific publication:</strong> a sponsored post can make sense, but it is framed as advertising, without promising an SEO effect and with the link marked as sponsored.</> : <><strong>Pour du trafic de référence ou la visibilité d&apos;une publication précise :</strong> une publication sponsorisée peut avoir du sens, mais elle est présentée comme de la publicité, sans promettre d&apos;effet SEO et avec le lien marqué comme sponsorisé.</>}</li>
            <li>{isEn ? <><strong>For verifying a social media account:</strong> paid articles do not count. Instagram, for example, states that it does not consider paid or promotional content as news sources for verification by notability.</> : <><strong>Pour la vérification d&apos;un compte sur les réseaux :</strong> les articles payants ne comptent pas. Instagram, par exemple, déclare ne pas considérer le contenu payant ou promotionnel comme source d&apos;actualité pour la vérification par notoriété.</>}</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? 'Nor do we offer a media outlet a reciprocal link in exchange for publishing. If an outlet publishes a story about your business, the right move is for your website to link to it afterwards, from a press section, with no prior conditions.' : "Nous n'offrons pas non plus à un média un lien réciproque en échange d'une publication. Si un média publie une information sur votre entreprise, il est correct que votre site la relie ensuite, depuis une rubrique presse, sans condition préalable."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn ? 'Strategy 1: be where people already look for you (reliable listings and directories)' : "Stratégie 1 : être là où l'on vous cherche déjà (fiches et annuaires fiables)"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? "The most accessible starting point is making sure your business is well represented on reference platforms: your Google Business Profile listing and the directories of your sector or chamber of commerce. What matters is consistency, not quantity: identical name, address and phone everywhere. Registering your site in hundreds of low-quality directories appears in Google's list of link spam examples; a few relevant ones are better." : "Le point de départ le plus accessible est de figurer correctement sur les plateformes de référence : votre fiche Google Business Profile et les annuaires de votre secteur ou de votre chambre de commerce. Ce qui compte, c'est la cohérence, pas la quantité : nom, adresse et téléphone identiques partout. Inscrire votre site dans des centaines d'annuaires de faible qualité figure parmi les exemples de spam de liens de Google ; mieux vaut quelques-uns, pertinents."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn ? 'Strategy 2: earned press, the realistic route for an SME' : 'Stratégie 2 : la presse gagnée, la voie réaliste pour une PME'}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? "A story is only published if there is something newsworthy. For small businesses, what usually works is a local track record with a story, an expert's opinion on a current topic in their sector, an action with community impact, or a seasonal subject. Without that angle, no press release improves anything." : "Une information n'est publiée que s'il y a un fait d'actualité. Pour les petites entreprises, ce qui fonctionne en général : une trajectoire locale avec une histoire, l'avis d'un expert sur un sujet d'actualité de son secteur, une action à impact local ou un sujet saisonnier. Sans cet angle, aucun communiqué n'améliore la situation."}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? 'Our method: first the story is defined; then a list of media is ordered in layers (local and regional, trade press, sections of national newspapers, and bodies that spread news such as associations or councils); the newsroom is contacted through the channels the outlet itself publishes on its website, never through guessed addresses; and we follow up. Nobody can guarantee that an outlet will publish: we work on the pitch, not on the result.' : "Notre méthode : d'abord on définit l'information ; ensuite on ordonne une liste de médias par couches (local et régional, presse spécialisée, rubriques de quotidiens généralistes et organismes relais comme associations ou mairies) ; on contacte la rédaction par les canaux que le média publie lui-même sur son site, jamais par des adresses devinées ; et on assure le suivi. Personne ne peut garantir qu'un média publiera : on travaille la proposition, pas le résultat."}
          </p>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? 'A press page on your website with your own photos, a ready-to-quote description of the business and a clear contact makes it easier for a journalist to write about you without asking for anything else.' : "Une page presse sur votre site, avec vos propres photos, une description de l'entreprise prête à citer et un contact clair, permet à un journaliste d'écrire sur vous sans rien vous demander de plus."}
          </p>
        </section>

        <BlogBanner variant="seo" lang={lang} />

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn ? 'Strategy 3: partnerships with complementary businesses' : 'Stratégie 3 : partenariats avec des entreprises complémentaires'}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? "A service business and another that shares clients without competing can recommend each other naturally: a joint guide, a shared event, or an article where one cites the other because they genuinely work together. The red line is systematic exchange: mass or obligatory swaps of the “link to me and I'll link to you” kind fall under what Google considers link spam. If there is a link, it should make sense for the reader even if search engines did not exist." : "Une entreprise de services et une autre qui partage les mêmes clients sans la concurrencer peuvent se recommander naturellement : un guide commun, un événement partagé ou un article où l'une cite l'autre parce qu'elles travaillent vraiment ensemble. La ligne rouge, c'est le systématique : les échanges massifs ou obligatoires du type « liez-moi et je vous lie » relèvent de ce que Google considère comme du spam de liens. S'il y a un lien, il doit avoir du sens pour le lecteur même si les moteurs de recherche n'existaient pas."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn ? 'Strategy 4: content worth citing' : "Stratégie 4 : un contenu qui mérite d'être cité"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? 'The most sustainable links come from content that others want to cite: an exhaustive, up-to-date guide, original data from your sector, a useful tool or template. For an SME, one in-depth piece usually performs better than several half-finished ones. And not only for links: clear, verifiable content is also easier for search engines and AI assistants to cite.' : "Les liens les plus durables viennent d'un contenu que les autres veulent citer : un guide exhaustif et à jour, des données propres à votre secteur, un outil ou un modèle utile. Pour une PME, une pièce approfondie rapporte généralement plus que plusieurs pièces bâclées. Et pas seulement pour les liens : un contenu clair et vérifiable est aussi plus facile à citer pour les moteurs de recherche et les assistants IA."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn ? 'How to choose a media outlet or blog' : 'Comment choisir un média ou un blog'}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? 'If you decide to publish on a third-party outlet, whether as press or as advertising, check that its topic is genuine and not just a category that accepts any subject, that it has authentic organic traffic (high authority metrics with almost no visits are a sign of sites built to sell links), that the price is consistent with that traffic, and that it is clear whether the link is marked as sponsored.' : "Si vous décidez de publier sur un média tiers, en presse ou en publicité, vérifiez que sa thématique est réelle et pas seulement une catégorie qui accepte tout sujet, qu'il a un trafic organique authentique (des métriques d'autorité élevées avec presque aucune visite signalent des sites créés pour vendre des liens), que le prix est cohérent avec ce trafic et qu'il est clair si le lien est marqué comme sponsorisé."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn ? 'What to avoid' : "Ce qu'il faut éviter"}
          </h2>
          <ul className="list-disc pl-6 text-gray-600 mb-4 leading-relaxed space-y-2">
            <li>{isEn ? <><strong>Private blog networks and automated link services.</strong> They are among the link spam examples Google cites.</> : <><strong>Les réseaux de blogs privés et les services automatisés de liens.</strong> Ils figurent parmi les exemples de spam de liens cités par Google.</>}</li>
            <li>{isEn ? <><strong>Over-optimised anchors.</strong> If every link repeats the same keyword, the profile looks artificial. A natural profile mixes brand, URL and variants.</> : <><strong>Les ancres sur-optimisées.</strong> Si tous les liens répètent le même mot-clé, le profil paraît artificiel. Un profil naturel mélange marque, URL et variantes.</>}</li>
            <li>{isEn ? <><strong>Paying for links without marking them.</strong> An advertising link must carry rel=&quot;sponsored&quot; or rel=&quot;nofollow&quot;.</> : <><strong>Payer des liens sans les marquer.</strong> Un lien publicitaire doit porter rel=&quot;sponsored&quot; ou rel=&quot;nofollow&quot;.</>}</li>
            <li>{isEn ? <><strong>Promises of rankings.</strong> Nobody can guarantee them, with more links or better links.</> : <><strong>Les promesses de positions.</strong> Personne ne peut les garantir, avec plus de liens ou de meilleurs liens.</>}</li>
          </ul>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn ? "If you want to know the current state of your website's link profile and whether it is worth investing in this area, ask us for a free diagnosis." : "Si vous voulez connaître l'état actuel du profil de liens de votre site et savoir s'il vaut la peine d'investir dans ce domaine, demandez-nous un diagnostic gratuit."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn ? 'Sources' : 'Sources'}
          </h2>
          <ul className="list-disc pl-6 text-gray-600 leading-relaxed space-y-1">
            <li><a href="https://developers.google.com/search/docs/essentials/spam-policies" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central: spam policies</a></li>
            <li><a href="https://developers.google.com/search/docs/crawling-indexing/qualify-outbound-links" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Search Central: qualify outbound links</a></li>
            <li><a href="https://about.instagram.com/blog/announcements/understanding-verification-on-instagram" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Instagram: understanding verification</a></li>
          </ul>
        </section>

        <section className="mw-skin-cta text-white rounded-3xl p-8 mt-12">
          <h2 className="text-2xl font-bold mb-4">
            {isEn ? "Need help with your digital marketing?" : "Besoin d'aide avec votre marketing digital ?"}
          </h2>
          <p className="text-primary-200 mb-6">
            {isEn ? "Tell us about your project and we'll get back to you within 24 hours." : "Parlez-nous de votre projet et nous vous répondrons dans les 24 heures."}
          </p>
          <div className="rounded-3xl bg-white p-6 sm:p-8 text-gray-900 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
            <ContactForm formType={`blog-${lang}`} />
          </div>
        </section>
      </div>
      <RelatedArticles category="SEO" />
    </>
  );
}
