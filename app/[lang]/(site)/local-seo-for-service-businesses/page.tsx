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
    title: isEn
      ? "Local SEO for Service Businesses in Your Area"
      : "SEO local pour entreprises de services",
    description: isEn
      ? "What a service business needs to improve its local presence and attract more customers from Google in its area."
      : "Ce dont une entreprise de services a besoin pour améliorer sa présence locale et attirer plus de clients depuis Google dans sa zone.",
    openGraph: openGraphIntl(lang, "local-seo-for-service-businesses"),
    alternates: alternatesFor(`/${lang}/${lang === "en" ? "local-seo-for-service-businesses" : "seo-local-entreprises-de-services"}/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/${lang === "en" ? "local-seo-for-service-businesses" : "seo-local-entreprises-de-services"}/`,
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
            { label: isEn ? "Local SEO" : "SEO local" },
          ]}
        />
        <p className="text-sm text-accent-500 font-semibold mb-2">SEO Local</p>
        <IntlArticleJsonLd lang={lang} slug="local-seo-for-service-businesses" headline={isEn ? "Local SEO for service businesses: how to get customers in your area" : "SEO local pour les entreprises de services : comment attirer des clients dans votre zone"} image="/og-seo-local-empresas-servicios.jpg" />
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn
            ? "Local SEO for service businesses: how to get customers in your area"
            : "SEO local pour les entreprises de services : comment attirer des clients dans votre zone"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn
            ? "Local SEO is how a business with a physical presence or a defined service area appears when people nearby search for what it does. This guide explains how it works, what Google says determines local results and what you can do to improve your position."
            : "Le SEO local est ce qui permet à une entreprise avec une présence physique ou une zone d'intervention définie d'apparaître quand des personnes proches recherchent ce qu'elle fait. Ce guide explique son fonctionnement, ce que Google indique sur les résultats locaux et ce que vous pouvez faire pour améliorer votre position."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn
            ? "What local SEO is and why it matters"
            : "Qu'est-ce que le SEO local et pourquoi c'est important"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Local SEO is the set of actions that help your business appear when people in your area search for services you offer. For searches such as 'plumber near me' or 'dentist in [city]', Google often shows a map with a few local businesses above the organic results. Appearing there can bring direct calls and visits, though what shows up depends on the search, the place and the searcher."
            : "Le SEO local est l'ensemble des actions qui aident votre entreprise à apparaître quand des personnes de votre zone recherchent vos services. Pour des recherches comme « plombier près de chez moi » ou « dentiste à [ville] », Google affiche souvent une carte avec quelques entreprises locales au-dessus des résultats organiques. Y apparaître peut générer des appels et des visites directs, mais ce qui s'affiche dépend de la recherche, du lieu et de la personne."}
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "For service businesses — plumbers, lawyers, accountants, clinics, restaurants, trades — many searches have local intent: the person wants a provider in a specific place and is usually close to contacting one. We do not have a verified figure for how many of your customers come from local search; measure it in your own Google Business Profile and web analytics."
            : "Pour les entreprises de services — plombiers, avocats, comptables, cliniques, restaurants, artisans — de nombreuses recherches ont une intention locale : la personne cherche un prestataire dans un lieu précis et est souvent proche de le contacter. Nous n'avons pas de chiffre vérifié sur la part de vos clients venant de la recherche locale ; mesurez-la dans votre fiche Google Business Profile et votre analytique web."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn
            ? "Google Business Profile: your local card on Google Maps"
            : "Google Business Profile : votre fiche locale sur Google Maps"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Google Business Profile (formerly Google My Business) is the free tool that controls how your business appears in Google Search and Maps, and it is a core piece of local SEO. Complete every section (hours, services, description, attributes), keep the information accurate, add real photos, reply to reviews and add your service areas if you travel to customers. Google states that local results are not for sale: there is no way to pay for a better local ranking."
            : "Google Business Profile (anciennement Google My Business) est l'outil gratuit qui contrôle l'apparition de votre entreprise dans la recherche Google et Maps, et c'est une pièce centrale du SEO local. Complétez chaque section (horaires, services, description, attributs), gardez les informations exactes, ajoutez de vraies photos, répondez aux avis et indiquez vos zones de service si vous vous déplacez chez les clients. Google précise que les résultats locaux ne s'achètent pas : il n'existe aucun moyen de payer pour un meilleur classement local."}
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Choose the primary category that most accurately describes your main service, and use secondary categories for the rest. Categories are part of how Google judges relevance, so a vague or wrong category works against you."
            : "Choisissez la catégorie principale qui décrit le plus précisément votre service principal et utilisez les catégories secondaires pour le reste. Les catégories participent à l'évaluation de la pertinence par Google : une catégorie vague ou erronée joue contre vous."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn
            ? "Local ranking factors"
            : "Facteurs de positionnement local"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "According to Google's own help page, local results are based mainly on three factors: relevance (how well your profile matches the search), distance (how far you are from the searcher or the stated location) and prominence (how well known your business is, which Google says depends partly on reviews and on links from other websites). Google keeps the details of the ranking confidential. You can work on the completeness of your profile and on your reputation; distance is fixed by your location."
            : "Selon la page d'aide officielle de Google, les résultats locaux reposent principalement sur trois facteurs : la pertinence (dans quelle mesure votre fiche correspond à la recherche), la distance (éloignement par rapport à la personne ou au lieu indiqué) et la notoriété (à quel point votre entreprise est connue, ce qui dépend en partie des avis et des liens d'autres sites, selon Google). Google garde confidentiels les détails du classement. Vous pouvez travailler la complétude de votre fiche et votre réputation ; la distance est fixée par votre emplacement."}
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "What you can reasonably work on: a complete and accurate profile, genuine reviews and replies to them, a clear website with a page per service, and links from relevant local sources such as local media or business associations. Keep your name, address and phone number consistent across your website and profiles — a sensible practice, though Google does not publish how much weight it carries."
            : "Ce sur quoi vous pouvez raisonnablement travailler : une fiche complète et exacte, de vrais avis et les réponses qui y sont apportées, un site clair avec une page par service, et des liens de sources locales pertinentes comme les médias locaux ou les associations professionnelles. Gardez un nom, une adresse et un téléphone cohérents sur votre site et vos profils — une bonne pratique, bien que Google ne publie pas le poids qu'elle a."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn
            ? "Local keywords with the most potential"
            : "Mots-clés locaux avec le plus de potentiel"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Local keywords usually combine a service with a place: '[service] in [city]', '[service] near [neighbourhood]'. They have lower volume than generic terms but a clearer intent. Check real demand in Google Search Console and Google Business Profile performance data rather than assuming it, and use these terms naturally on pages that genuinely serve that place."
            : "Les mots-clés locaux combinent en général un service et un lieu : « [service] à [ville] », « [service] près de [quartier] ». Leur volume est plus faible que celui des termes génériques mais leur intention est plus claire. Vérifiez la demande réelle dans Google Search Console et dans les données de performance de la fiche plutôt que de la supposer, et utilisez ces termes naturellement sur des pages qui servent réellement ce lieu."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn
            ? "How to build local authority with reviews and citations"
            : "Comment construire une autorité locale avec les avis et les citations"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Citations are mentions of your business name, address and phone number on other websites such as directories or local media. Google does not say how much they weigh, so treat them as a way to be consistent and findable, not as a ranking formula. Prioritise the profiles your customers actually use (Google Business Profile, Apple Maps, Bing Places, and the directories of your sector), and avoid low-quality directories created only to place links."
            : "Les citations sont des mentions du nom, de l'adresse et du téléphone de votre entreprise sur d'autres sites, comme des annuaires ou des médias locaux. Google ne dit pas quel poids elles ont : considérez-les comme un moyen d'être cohérent et trouvable, pas comme une formule de classement. Priorisez les profils que vos clients utilisent réellement (Google Business Profile, Apple Maps, Bing Places et les annuaires de votre secteur) et évitez les annuaires de faible qualité créés uniquement pour placer des liens."}
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Google lists reviews among the elements of prominence. A sustainable approach: ask satisfied customers for a review once the service is done, never offer incentives for reviews or write them yourself, and reply to every review — positive or negative — in a professional way. There is no minimum number that guarantees results."
            : "Google cite les avis parmi les éléments de notoriété. Une approche durable : demandez un avis aux clients satisfaits une fois le service terminé, ne proposez jamais de contrepartie pour des avis et n'en rédigez pas vous-même, et répondez à chaque avis — positif ou négatif — de façon professionnelle. Il n'existe pas de nombre minimum qui garantisse des résultats."}
        </p>

        <p className="text-sm text-gray-500 mb-4">
          {isEn
            ? <>Source: <a href="https://support.google.com/business/answer/7091?hl=en" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google Business Profile Help: improve your local ranking on Google</a>. Nobody can guarantee a position in the local results.</>
            : <>Source : <a href="https://support.google.com/business/answer/7091?hl=fr" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Aide Google Business Profile : améliorer votre classement local sur Google</a>. Personne ne peut garantir une position dans les résultats locaux.</>}
        </p>

        <BlogBanner variant="seo" lang={lang} />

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
      <RelatedArticles category="SEO Local" />
    </>
  );
}
