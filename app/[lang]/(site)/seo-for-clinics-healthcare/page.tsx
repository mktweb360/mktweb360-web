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
      ? "SEO for Clinics: Attract Patients on Google"
      : "SEO pour cliniques : attirer des patients",
    description: isEn
      ? "SEO for clinics and healthcare centres: how patients search, why Google Business Profile matters most, the searches that bring bookings and common mistakes."
      : "SEO pour cliniques : comment cherchent les patients, le rôle de la fiche Google Business Profile, les recherches qui amènent des rendez-vous et les erreurs.",
    alternates: alternatesFor(`/${lang}/seo-for-clinics-healthcare/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/seo-for-clinics-healthcare/`,
    },
    openGraph: {
      images: ogImagesIntl("seo-for-clinics-healthcare"),
      title: isEn
        ? "SEO for Clinics and Healthcare Centres: How to Attract Patients on Google | Mkt Web 360"
        : "SEO pour les cliniques et centres de santé : comment attirer des patients sur Google | Mkt Web 360",
      description: isEn
        ? "How patients find a clinic on Google, why the Business Profile matters and what changes in health SEO. For dental, physiotherapy and healthcare centres."
        : "Comment les patients trouvent une clinique sur Google, pourquoi la fiche Business Profile compte et ce qui change en SEO médical. Pour cliniques dentaires, kinésithérapie et centres de santé.",
    },
  };
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";

  const faqs = [
    {
      q: isEn
        ? "Why is SEO for a clinic different from other businesses?"
        : "Pourquoi le SEO d'une clinique est-il différent des autres entreprises ?",
      a: isEn
        ? "Because health is a YMYL (Your Money or Your Life) sector for Google: decisions affect people's wellbeing, so the search engine demands more authority and trustworthiness signals (E-E-A-T). A clinic must demonstrate experience, medical specialisation and trust more explicitly than a conventional business."
        : "Parce que la santé est un secteur YMYL (Your Money or Your Life) pour Google : les décisions affectent le bien-être des personnes, donc le moteur de recherche exige plus de signaux d'autorité et de fiabilité (E-E-A-T). Une clinique doit démontrer son expérience, sa spécialisation médicale et sa fiabilité de façon plus explicite qu'une entreprise conventionnelle.",
    },
    {
      q: isEn
        ? "How long does it take for a clinic to notice results with SEO?"
        : "Combien de temps faut-il à une clinique pour voir des résultats avec le SEO ?",
      a: isEn
        ? "As a reference, not a guarantee: the first effects on a well-optimised Google Business Profile are usually seen in 1 to 2 months, while organic web ranking takes longer (first results at 3 to 6 months and consolidation at 6 to 12), depending on local competition and the starting point. Nobody can promise a position: Google states there is no way to pay for a better local ranking."
        : "À titre indicatif, sans garantie : les premiers effets sur une fiche Google Business Profile bien optimisée se voient généralement en 1 à 2 mois, tandis que le positionnement organique du site demande plus de temps (premiers résultats à 3-6 mois et consolidation à 6-12), selon la concurrence locale et le point de départ. Personne ne peut promettre une position : Google indique qu'il n'existe aucun moyen de payer pour un meilleur classement local.",
    },
    {
      q: isEn
        ? "Is Google Business Profile essential for a clinic?"
        : "Google Business Profile est-il indispensable pour une clinique ?",
      a: isEn
        ? "In practice, yes. For searches with local intent Google shows a block of listings with a map (the Local Pack) above the usual organic results, and that block is fed by Business Profiles. Google says local results depend mainly on relevance, distance and prominence. Without a complete profile (categories, services, photos, opening hours and reviews) a clinic has far fewer chances of appearing there."
        : "Dans la pratique, oui. Pour les recherches à intention locale, Google affiche un bloc de fiches avec carte (le Local Pack) au-dessus des résultats organiques habituels, et ce bloc s'alimente des fiches Business Profile. Google indique que les résultats locaux dépendent surtout de la pertinence, de la distance et de la notoriété. Sans une fiche complète (catégories, services, photos, horaires et avis), une clinique a beaucoup moins de chances d'y apparaître.",
    },
    {
      q: isEn
        ? "Do reviews influence a clinic's ranking?"
        : "Les avis influencent-ils le positionnement d'une clinique ?",
      a: isEn
        ? "They help. Google itself says that more reviews and positive ratings can help a business's local ranking, and for a patient they are a trust signal before the first call. The sensible approach is a steady flow of real reviews that you reply to, never bought or incentivised ones. We cannot promise a specific effect on ranking or on bookings."
        : "Ils aident. Google indique lui-même que davantage d'avis et de bonnes notes peuvent aider le classement local d'une entreprise, et pour un patient ils sont un signal de confiance avant le premier appel. La bonne approche est un flux régulier d'avis réels auxquels on répond, jamais achetés ni rémunérés. Nous ne pouvons pas promettre un effet précis sur le classement ni sur les rendez-vous.",
    },
    {
      q: isEn
        ? "Is having a blog on a clinic's website useful?"
        : "Est-il utile d'avoir un blog sur le site web d'une clinique ?",
      a: isEn
        ? "Yes, if done well. A blog that answers patients' real questions reinforces topical authority and captures informational searches that later become patients. The common mistake is publishing generic content or content without medical expertise, which adds value for neither Google nor the patient."
        : "Oui, si c'est bien fait. Un blog qui répond aux vraies questions des patients renforce l'autorité thématique et capte des recherches informatives qui se transforment ensuite en patients. L'erreur fréquente est de publier du contenu générique ou sans expertise médicale, qui n'apporte rien ni à Google ni au patient.",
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
                ? "SEO for clinics and healthcare centres"
                : "SEO pour les cliniques et centres de santé",
            },
          ]}
        />

        <p className="text-sm text-accent-500 font-semibold mb-2">
          {isEn ? "SEO" : "SEO"}
        </p>
        <IntlArticleJsonLd lang={lang} slug="seo-for-clinics-healthcare" headline={isEn ? "SEO for clinics and healthcare centres: how to attract patients on Google" : "SEO pour cliniques : attirer des patients"} image="/og-seo-clinicas-centros-salud-captar-pacientes.jpg" />
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn
            ? "SEO for clinics and healthcare centres: how to attract patients on Google"
            : "SEO pour cliniques : attirer des patients"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn
            ? "Many patients look a clinic up on Google before calling. If your centre does not appear when someone searches for your speciality in your area, that person may end up at the practice next door. Healthcare SEO has its own rules, and it is worth knowing them."
            : "Beaucoup de patients cherchent une clinique sur Google avant d'appeler. Si votre centre n'apparaît pas quand quelqu'un cherche votre spécialité dans votre zone, cette personne peut finir dans le cabinet d'à côté. Le SEO médical a ses propres règles, et il vaut la peine de les connaître."}
        </p>

        <section className="mb-10">
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "Attracting patients no longer depends only on word of mouth or a sign on the facade: many people check a clinic online before deciding whether to call. We do not quote a percentage here because the figures circulating come from sector blogs we cannot verify. What does not need a statistic is the logic: for a dental clinic, a physiotherapy centre or a psychology practice, being visible at the moment the patient searches can make a difference to the appointments diary."
              : "Attirer des patients ne dépend plus seulement du bouche-à-oreille ni de l'enseigne en façade : beaucoup de personnes se renseignent en ligne sur une clinique avant de décider d'appeler. Nous ne citons pas de pourcentage ici, car les chiffres qui circulent viennent de blogs sectoriels que nous ne pouvons pas vérifier. Ce qui n'a pas besoin de statistique, c'est la logique : pour une clinique dentaire, un centre de kinésithérapie ou un cabinet de psychologie, être visible au moment où le patient cherche peut faire la différence dans l'agenda."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "Why clinic SEO is different"
              : "Pourquoi le SEO des cliniques est différent"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "Health is, for Google, a YMYL sector — Your Money or Your Life: content that can affect a person's wellbeing or important decisions. Google says its systems give even more weight to content with strong E-E-A-T (experience, expertise, authoritativeness and trust) on these topics, and that of those aspects trust is the most important. E-E-A-T is not a specific ranking factor in itself, but it guides what good content looks like. A clinic does not just compete for keywords: it has to show it is a trustworthy medical source. In practice that means information about the team and its qualifications, clearly defined specialities and accurate content that matches established medical consensus."
              : "La santé est, pour Google, un secteur YMYL — Your Money or Your Life : des contenus qui peuvent affecter le bien-être d'une personne ou ses décisions importantes. Google indique que ses systèmes accordent encore plus de poids aux contenus qui présentent un E-E-A-T solide (expérience, expertise, autorité et confiance) sur ces thématiques, et que parmi ces aspects la confiance est le plus important. L'E-E-A-T n'est pas en soi un facteur de classement précis, mais il guide ce qu'est un bon contenu. Une clinique ne rivalise pas seulement pour des mots-clés : elle doit montrer qu'elle est une source médicale digne de confiance. Concrètement : des informations sur l'équipe et ses qualifications, des spécialités clairement définies et un contenu exact, conforme au consensus médical établi."}
          </p>
          <p className="text-sm text-gray-500">
            {isEn ? "Source: " : "Source : "}
            <a
              href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-500 hover:underline"
            >
              Google Search Central
            </a>
            {isEn ? ", creating helpful, reliable, people-first content." : ", créer du contenu utile, fiable et centré sur les personnes."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "The triple intent of the patient"
              : "La triple intention du patient"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "Those who search for health on Google are not always looking for the same thing. There is an informational intent ('why does my jaw hurt when chewing'), a local intent ('dentist near me open today') and a transactional intent ('book appointment dental implant London'). An effective healthcare SEO strategy covers all three: content that resolves doubts, local presence that captures proximity and service pages that convert the search into an appointment. Attending to only one of them leaves patients behind."
              : "Ceux qui cherchent de la santé sur Google ne cherchent pas toujours la même chose. Il y a une intention informationnelle ('pourquoi ma mâchoire fait-elle mal en mastiquant'), une intention locale ('dentiste près de chez moi ouvert aujourd'hui') et une intention transactionnelle ('prendre rendez-vous implant dentaire Paris'). Une stratégie SEO médical efficace couvre les trois : contenu qui résout les doutes, présence locale qui capte la proximité et pages de service qui convertissent la recherche en rendez-vous. S'occuper seulement de l'une d'elles laisse des patients en chemin."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "Google Business Profile: the main asset"
              : "Google Business Profile : l'actif principal"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "For local searches the Google profile often weighs as much as the website, because the block of listings with a map (the Local Pack) appears before the organic results. Google says local results are mainly based on relevance (how well the profile matches the search), distance and prominence (how well known the business is, including links and reviews), and that it is not possible to pay for a better local ranking. That is why it is worth looking after the profile: correct categories and services, real photos, accurate opening hours and a steady flow of genuine reviews."
              : "Pour les recherches locales, la fiche Google pèse souvent autant que le site web, car le bloc de fiches avec carte (le Local Pack) apparaît avant les résultats organiques. Google indique que les résultats locaux reposent surtout sur la pertinence (à quel point la fiche correspond à la recherche), la distance et la notoriété (à quel point l'entreprise est connue, y compris via les liens et les avis), et qu'il est impossible de payer pour un meilleur classement local. C'est pourquoi il vaut la peine de soigner la fiche : bonnes catégories et services, photos réelles, horaires exacts et un flux régulier d'avis authentiques."}
          </p>
          <p className="text-sm text-gray-500">
            {isEn ? "Source: " : "Source : "}
            <a
              href="https://support.google.com/business/answer/7091?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent-500 hover:underline"
            >
              Google Business Profile Help
            </a>
            {isEn ? ", how to improve your local ranking." : ", comment améliorer votre classement local."}
          </p>
        </section>

        <div className="bg-primary-50 rounded-xl p-6 border border-primary-100 mb-10">
          <p className="font-semibold text-primary-700 mb-2">
            {isEn
              ? "Does your clinic appear when people search for your speciality in your area?"
              : "Votre clinique apparaît-elle quand on cherche votre spécialité dans votre zone ?"}
          </p>
          <p className="text-gray-600 text-sm mb-4">
            {isEn
              ? "We analyse your local visibility, your Google profile and your website, and tell you what is missing to attract more patients."
              : "Nous analysons votre visibilité locale, votre fiche Google et votre site web, et vous indiquons ce qui manque pour attirer plus de patients."}
          </p>
          <Link
            href={`/${lang}/local-seo-services/`}
            className="inline-block bg-accent-500 text-white px-6 py-2.5 rounded-full font-semibold text-sm hover:bg-accent-600 transition-colors"
          >
            {isEn
              ? "See local SEO for clinics"
              : "Voir le SEO local pour cliniques"}
          </Link>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "The searches that generate real patients"
              : "Les recherches qui génèrent de vrais patients"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "Not all visits are worth the same. Searches with local and transactional intent — 'dental clinic [city]', 'emergency physiotherapy [neighbourhood]', 'first psychology consultation [area]' — are those that fill the appointments diary. The work consists of identifying these queries for each speciality and area, and building pages that answer them clearly: what you offer, for whom, with what guarantees and how to book an appointment. A clinic with several specialities needs a page per service, not a single generic page."
              : "Toutes les visites ne se valent pas. Les recherches avec une intention locale et transactionnelle — 'clinique dentaire [ville]', 'urgences kinésithérapie [quartier]', 'première consultation psychologie [zone]' — sont celles qui remplissent l'agenda. Le travail consiste à identifier ces requêtes pour chaque spécialité et zone, et à construire des pages qui y répondent clairement : ce que vous proposez, pour qui, avec quelles garanties et comment prendre rendez-vous. Une clinique avec plusieurs spécialités a besoin d'une page par service, pas d'une seule page générique."}
          </p>
        </section>

        <BlogBanner lang={lang} />

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "Common mistakes in a clinic's blog"
              : "Erreurs fréquentes dans le blog d'une clinique"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "A medical blog misunderstood subtracts rather than adds. The most common mistakes: copying generic content from other websites (Google penalises lack of originality, even more so in health), publishing without professional medical criteria, or writing for the search engine and not for the patient. Good healthcare content answers a real doubt with rigour, conveys trust and links naturally to the corresponding service. Quality and authority above quantity."
              : "Un blog médical mal compris soustrait plutôt qu'il n'ajoute. Les erreurs les plus courantes : copier du contenu générique d'autres sites web (Google pénalise le manque d'originalité, encore plus en santé), publier sans critère professionnel médical, ou rédiger pour le moteur de recherche et non pour le patient. Un bon contenu médical répond à un doute réel avec rigueur, transmet de la confiance et lie naturellement vers le service correspondant. Qualité et autorité au-dessus de la quantité."}
          </p>
        </section>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "How long before you notice results"
              : "Combien de temps avant de voir des résultats"}
          </h2>
          <p className="text-gray-600 mb-4 leading-relaxed">
            {isEn
              ? "The local part usually moves first. As a reference, not a guarantee, the first effects of a well-optimised Google Business Profile tend to be seen in 1 to 2 months. Organic web ranking is slower: first results at 3 to 6 months and consolidation at 6 to 12, depending on local competition and the starting point. Working on both in parallel lets a clinic build visibility in the short term and a solid base for the medium term. We do not promise positions or a number of appointments."
              : "La partie locale bouge généralement en premier. À titre indicatif, sans garantie, les premiers effets d'une fiche Google Business Profile bien optimisée se voient en 1 à 2 mois. Le positionnement organique du site est plus lent : premiers résultats à 3-6 mois et consolidation à 6-12, selon la concurrence locale et le point de départ. Travailler les deux en parallèle permet de gagner en visibilité à court terme et de construire une base solide à moyen terme. Nous ne promettons ni positions ni nombre de rendez-vous."}
          </p>
        </section>

        <div className="mw-skin-cta text-white rounded-3xl p-8 mb-10 text-center">
          <h2 className="text-2xl font-bold mb-3">
            {isEn
              ? "Fill your clinic's diary with patients from your area"
              : "Remplissez l'agenda de votre clinique avec des patients de votre zone"}
          </h2>
          <p className="text-primary-200 mb-6">
            {isEn
              ? "We work healthcare SEO with its own rules: medical authority, optimised Google profile and pages that convert searches into appointments."
              : "Nous travaillons le SEO médical avec ses propres règles : autorité médicale, fiche Google optimisée et pages qui convertissent les recherches en rendez-vous."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/${lang}/contact/`}
              className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors"
            >
              {isEn
                ? "Request a diagnosis for your clinic"
                : "Demander un diagnostic pour votre clinique"}
            </Link>
            <Link
              href={`/${lang}/${lang === "en" ? "google-business-profile-service" : "gestion-google-business-profile"}/`}
              className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
            >
              {isEn
                ? "See Google Business Profile"
                : "Voir Google Business Profile"}
            </Link>
          </div>
        </div>

        <section className="mb-10">
          <h2 className="text-2xl font-bold text-primary-600 mb-4">
            {isEn
              ? "Frequently asked questions about SEO for clinics"
              : "Questions fréquentes sur le SEO pour les cliniques"}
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

        <p className="text-sm text-gray-500 pt-4">
          {isEn ? "Related services: " : "Services associés : "}
          <Link
            href={`/${lang}/local-seo-services/`}
            className="text-accent-500 hover:underline"
          >
            {isEn ? "Local SEO" : "SEO Local"}
          </Link>{" "}
          ·{" "}
          <Link
            href={`/${lang}/${lang === "en" ? "google-business-profile-service" : "gestion-google-business-profile"}/`}
            className="text-accent-500 hover:underline"
          >
            {isEn ? "Google Business Profile" : "Google Business Profile"}
          </Link>
        </p>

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
