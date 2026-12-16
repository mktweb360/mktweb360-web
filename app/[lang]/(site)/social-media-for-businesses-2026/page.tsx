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
      ? "Social Media for Businesses 2026: What Works"
      : "Réseaux sociaux pour entreprises en 2026",
    description: isEn
      ? "Social media for businesses in 2026: what the Cyberclick and Metricool study shows about TikTok, Instagram and LinkedIn, and how to choose your main network."
      : "Réseaux sociaux pour entreprises en 2026 : ce que l'étude Cyberclick et Metricool montre sur TikTok, Instagram et LinkedIn, et quel réseau prioriser.",
    alternates: alternatesFor(`/${lang}/social-media-for-businesses-2026/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/social-media-for-businesses-2026/`,
    },
    openGraph: {
      images: ogImagesIntl("social-media-for-businesses-2026"),
      title: isEn
        ? "Social Media for Businesses in 2026: What the Data Actually Says Works | Mkt Web 360"
        : "Réseaux Sociaux pour Entreprises en 2026 : Ce que Disent Vraiment les Données | Mkt Web 360",
      description: isEn
        ? "The Cyberclick and Metricool study combines 39 million posts and a survey of 150 professionals. Which data is performance, which is opinion."
        : "L'étude de Cyberclick et Metricool combine 39 millions de publications et une enquête auprès de 150 professionnels. Quelles données sont de la performance, lesquelles des opinions.",
    },
  };
}

const FAQS_EN = [
  {
    q: "Which social network should I prioritise if I have limited time?",
    a: "B2B: LinkedIn is the clear priority in 2026. B2C with a visually attractive product: Instagram offers better stability. TikTok has greater potential organic reach but requires more video production resources.",
  },
  {
    q: "Is Facebook still working for businesses in 2026?",
    a: "Facebook is losing perceived relevance (46% of marketers believe it will lose relevance) but remains effective for audiences aged 35+, local groups and retargeting. The mistake is abandoning it because of trends without analysing whether your clients are actually there.",
  },
  {
    q: "Do I need to be on every social network?",
    a: "No. The strategy of being everywhere distributes resources without critical mass. Choose 1–2 networks where your ideal client is, dominate them with consistency, and expand only when the first platform is performing well.",
  },
  {
    q: "How many posts should I publish per week?",
    a: "LinkedIn: 3–5. Instagram: 4–7. TikTok: 5–7 to gain traction. The most important thing is consistency: posting irregularly is more damaging than posting less but regularly.",
  },
];

const FAQS_FR = [
  {
    q: "Quel réseau social dois-je prioriser si j'ai peu de temps ?",
    a: "B2B : LinkedIn est la priorité claire en 2026. B2C avec un produit visuellement attractif : Instagram offre une meilleure stabilité. TikTok a un plus grand potentiel de portée organique mais nécessite plus de ressources de production vidéo.",
  },
  {
    q: "Facebook fonctionne-t-il encore pour les entreprises en 2026 ?",
    a: "Facebook perd en pertinence perçue (46 % des marketeurs pensent qu'il perdra en relevance) mais reste efficace pour les audiences 35+, les groupes locaux et le retargeting. L'erreur est de l'abandonner par effet de mode sans analyser si vos clients y sont réellement.",
  },
  {
    q: "Dois-je être présent sur tous les réseaux sociaux ?",
    a: "Non. La stratégie de présence partout distribue les ressources sans masse critique. Choisissez 1 à 2 réseaux où se trouve votre client idéal, dominez-les avec constance, et ne vous développez que lorsque la première plateforme fonctionne bien.",
  },
  {
    q: "Combien de publications dois-je faire par semaine ?",
    a: "LinkedIn : 3 à 5. Instagram : 4 à 7. TikTok : 5 à 7 pour gagner de la traction. Le plus important est la régularité : publier de façon irrégulière est plus néfaste que publier moins mais régulièrement.",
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
            { label: isEn ? "Social Media for Businesses 2026" : "Réseaux Sociaux pour Entreprises 2026" },
          ]}
        />
        <p className="text-sm text-accent-500 font-semibold mb-2">
          {isEn ? "Social Media" : "Réseaux Sociaux"}
        </p>
        <IntlArticleJsonLd lang={lang} slug="social-media-for-businesses-2026" headline={isEn ? "Social media for businesses in 2026: what real data says about what actually works" : "Réseaux sociaux pour entreprises en 2026 : ce que disent les données réelles sur ce qui fonctionne vraiment"} image="/og-smm.jpg" />
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn
            ? "Social media for businesses in 2026: what real data says about what actually works"
            : "Réseaux sociaux pour entreprises en 2026 : ce que disent les données réelles sur ce qui fonctionne vraiment"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn
            ? "The Social Media 2026 Study by Cyberclick and Metricool combines the analysis of 39 million posts with a survey of 150 professionals. We separate performance data from opinion, and what it means for an SME. We help you turn it into a social media marketing strategy with sound judgement."
            : "L'étude Social Media 2026 de Cyberclick et Metricool combine l'analyse de 39 millions de publications et une enquête auprès de 150 professionnels. Nous séparons les données de performance des opinions, et ce que cela implique pour une PME. Nous vous aidons à en faire une stratégie de social media marketing réfléchie."}
        </p>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <p>
            {isEn
              ? "Every year a new social network appears promising to revolutionise everything, and an old one is supposedly dead. The problem is that most decisions about social media are made by intuition or fashion, not by data. The Social Media 2026 Study makes it possible to do exactly the opposite: look at what works before investing time and budget."
              : "Chaque année, un nouveau réseau social apparaît en promettant de tout révolutionner, et un ancien est supposément mort. Le problème est que la plupart des décisions sur les réseaux sociaux se prennent par intuition ou par mode, pas par les données. L'Étude Social Media 2026 permet de faire exactement le contraire : regarder ce qui fonctionne avant d'investir du temps et du budget."}
          </p>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? "The data from the Social Media 2026 Study" : "Les données de l'Étude Social Media 2026"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "The Social Media 2026 Study combines two kinds of data that should not be mixed: a performance analysis of 39 million posts, done by Metricool, and a perception survey of about 150 professionals, collected by Cyberclick (36.75% SMEs, 32.48% freelancers and 30.77% large companies, mostly from Spain). The first measures what happened; the second, what respondents believe will happen. A sample of 150 people guides but does not allow generalisation."
                : "L'étude Social Media 2026 combine deux types de données qu'il ne faut pas mélanger : une analyse de performance de 39 millions de publications, réalisée par Metricool, et une enquête de perception auprès d'environ 150 professionnels, recueillie par Cyberclick (36,75 % de PME, 32,48 % d'indépendants et 30,77 % de grandes entreprises, surtout en Espagne). La première mesure ce qui s'est passé ; la seconde, ce que les répondants pensent qu'il se passera. Un échantillon de 150 personnes oriente mais ne permet pas de généraliser."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "The general conclusion of the study is clear: there is no universal winning network. Some networks win on reach, others on stability and others on contact quality. The right question is not 'which network is best?' but 'which network is best for my type of business and my available resources?'"
                : "La conclusion générale de l'étude est claire : il n'y a pas de réseau gagnant universel. Certains réseaux gagnent en portée, d'autres en stabilité et d'autres en qualité des contacts. La bonne question n'est pas « quel réseau est le meilleur ? » mais « quel réseau est le meilleur pour mon type d'entreprise et mes ressources ? »"}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn
                ? "TikTok leads on impressions per post; Instagram stands out for stability"
                : "TikTok domine en impressions par publication ; Instagram se distingue par sa stabilité"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "In the performance analysis, TikTok generates more impressions and interactions per post than the other networks. Separately, 67.48% of the professionals surveyed believe it will gain the most relevance in 2026, but that is an opinion, not a measurement. One caveat: another Metricool study, focused only on TikTok and published in May 2026 (over 2.3 million posts from more than 92,000 accounts), measured a 31.3% fall in video views between January–February 2025 and the same period of 2026, while far more was being published. So there is more reach per post than on other networks, but saturation is eroding it. For a business that can produce short video regularly it remains an option, not a guarantee."
                : "Dans l'analyse de performance, TikTok génère plus d'impressions et d'interactions par publication que les autres réseaux. Par ailleurs, 67,48 % des professionnels interrogés pensent que ce sera le réseau qui gagnera le plus en pertinence en 2026, mais c'est une opinion, pas une mesure. Une nuance : une autre étude de Metricool, centrée sur TikTok et publiée en mai 2026 (plus de 2,3 millions de publications issues de plus de 92 000 comptes), a mesuré une baisse de 31,3 % des vues vidéo entre janvier-février 2025 et la même période de 2026, alors que l'on publiait bien plus. La portée par publication reste supérieure à celle des autres réseaux, mais la saturation l'érode. Pour une entreprise capable de produire de la vidéo courte régulièrement, cela reste une option, pas une garantie."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "Instagram, on the other hand, appears in the study as the most stable network across the metrics analysed and the one most respondents consider the most effective (33.33%). It does not offer the reach spikes of TikTok, but its performance is more predictable, which helps when you plan content with limited resources, for example for brands with a visual product."
                : "Instagram, en revanche, apparaît dans l'étude comme le réseau le plus stable sur les indicateurs analysés et celui que le plus de répondants jugent le plus efficace (33,33 %). Il n'offre pas les pics de portée de TikTok, mais ses performances sont plus prévisibles, ce qui aide quand on planifie du contenu avec des ressources limitées, par exemple pour des marques avec un produit visuel."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? "LinkedIn: a common option for B2B, with caveats" : "LinkedIn : une option courante pour le B2B, avec des nuances"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "For businesses selling to other businesses, LinkedIn is usually one of the networks to consider: 25.20% of respondents say it works best for them, and the study notes it works better for B2B. But the data also show that LinkedIn impressions fell 23% even though more content was published, so it is neither an easy nor a guaranteed route to leads."
                : "Pour les entreprises qui vendent à d'autres entreprises, LinkedIn est généralement l'un des réseaux à considérer : 25,20 % des répondants disent que c'est celui qui leur réussit le mieux, et l'étude note qu'il fonctionne mieux pour le B2B. Mais les données montrent aussi que les impressions sur LinkedIn ont baissé de 23 % alors que l'on publiait davantage : ce n'est ni une voie facile ni une voie garantie vers des leads."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "If your client is a business, LinkedIn deserves a serious test. We cover it in depth in our guide to LinkedIn for SMEs in 2026, with concrete tactics for generating leads without spending on advertising."
                : "Si votre client est une entreprise, LinkedIn mérite un test sérieux. Nous le développons en profondeur dans notre guide LinkedIn pour les PME en 2026, avec des tactiques concrètes pour générer des leads sans dépenser en publicité."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? "Short video is no longer a trend: it is the standard" : "La vidéo courte n'est plus une tendance : c'est le standard"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "Short video is the format most respondents (55.28%) consider most effective, and Metricool's TikTok analysis found video earns far more reach and interaction than images. It is no longer a novelty, but it is not the only route either: Instagram carousels are among the formats with the most impressions and interactions in the study."
                : "La vidéo courte est le format que le plus de répondants (55,28 %) jugent le plus efficace, et l'analyse TikTok de Metricool a constaté que la vidéo obtient bien plus de portée et d'interactions que les images. Ce n'est plus une nouveauté, mais ce n'est pas la seule voie : les carrousels Instagram figurent parmi les formats avec le plus d'impressions et d'interactions dans l'étude."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "This does not mean you need to produce expensive videos. It means that the ability to shoot short video with purpose becomes a basic competence in your content strategy. Integrating it well with the rest of your content marketing is what distinguishes publishing for its own sake from building an audience."
                : "Cela ne signifie pas que vous devez produire des vidéos coûteuses. Cela signifie que la capacité à filmer des vidéos courtes avec discernement devient une compétence de base de votre stratégie de contenu. L'intégrer correctement avec le reste de votre marketing de contenu est ce qui distingue publier pour publier de construire une audience."}
            </p>
          </section>

          <BlogBanner lang={lang} />

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn
                ? "From quantity to focus: the strategic shift of 2026"
                : "De la quantité au focus : le changement stratégique de 2026"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "The most important change the study reveals is not about platform but about mindset: companies are moving from volume to focus. Publishing a lot everywhere has stopped being a strategy; concentrating on fewer networks and doing it well is usually more sustainable for an SME."
                : "Le changement le plus important que révèle l'étude n'est pas de plateforme mais d'état d'esprit : les entreprises passent du volume à la concentration. Publier beaucoup partout n'est plus une stratégie ; se concentrer sur peu de réseaux et bien le faire est en général plus durable pour une PME."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "This shift has a practical reading for any SME with limited resources: it is better to dominate one or two networks with consistency than to maintain a mediocre presence on five. Focus reduces effort and increases impact."
                : "Ce changement a une lecture pratique pour toute PME avec des ressources limitées : il vaut mieux dominer un ou deux réseaux avec constance que de maintenir une présence médiocre sur cinq. Le focus réduit l'effort et augmente l'impact."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? "How to decide which network to prioritise" : "Comment décider quel réseau prioriser"}
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "The decision should depend on two variables: where your ideal client is and what production resources you have. A B2B business can start with LinkedIn; a B2C brand with a visual product, with Instagram; a business able to produce video regularly can try TikTok. And paid networks — such as PPC advertising — come in once you know which message converts."
                : "La décision devrait dépendre de deux variables : où se trouve votre client idéal et quelles ressources de production vous avez. Une entreprise B2B peut commencer par LinkedIn ; une marque B2C avec un produit visuel, par Instagram ; une entreprise capable de produire de la vidéo régulièrement peut essayer TikTok. Et les réseaux payants — comme la publicité PPC — entrent en jeu une fois que vous savez quel message convertit."}
            </p>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {isEn
                ? "Choose 1–2 channels, define a realistic posting frequency and measure for a quarter before changing strategy. What matters is deciding with your own data from each network, not with averages from other accounts."
                : "Choisissez 1 à 2 canaux, définissez une fréquence de publication réaliste et mesurez pendant un trimestre avant de changer de stratégie. L'important est de décider avec vos propres données de chaque réseau, pas avec des moyennes d'autres comptes."}
            </p>
          </section>

          <p className="text-sm text-gray-500">
            {isEn
              ? <>Sources: <a href="https://www.cyberclick.es/numerical-blog/como-estan-usando-las-empresas-las-redes-sociales-en-2026-estudio-social-media-2026-de-cyberclick-y-metricool" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Cyberclick and Metricool: Social Media Study 2026 (in Spanish)</a> · <a href="https://metricool.com/press-release-tiktok-study-2026/" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Metricool: 2026 TikTok study (press release)</a>. These are third-party studies: figures are a reference, not a promise of results.</>
              : <>Sources : <a href="https://www.cyberclick.es/numerical-blog/como-estan-usando-las-empresas-las-redes-sociales-en-2026-estudio-social-media-2026-de-cyberclick-y-metricool" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Cyberclick et Metricool : étude Social Media 2026 (en espagnol)</a> · <a href="https://metricool.com/press-release-tiktok-study-2026/" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Metricool : étude TikTok 2026 (communiqué)</a>. Ce sont des études de tiers : les chiffres sont une référence, pas une promesse de résultats.</>}
          </p>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">
              {isEn
                ? "Turn data into a social strategy built on evidence"
                : "Transformez les données en stratégie réseaux sociaux basée sur des preuves"}
            </h2>
            <p className="text-primary-200 mb-6">
              {isEn
                ? "At Mkt Web 360 we help businesses and SMEs choose the right networks, define the content that works and measure what truly matters."
                : "Chez Mkt Web 360, nous aidons les entreprises et PME à choisir les bons réseaux, définir le contenu qui fonctionne et mesurer ce qui compte vraiment."}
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
                {isEn ? "See Social Media Marketing service" : "Voir le service Social Media Marketing"}
              </a>
            </div>
          </div>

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
