import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BlogBanner } from "@/components/BlogBanner";
import { RelatedArticles } from "@/components/RelatedArticles";
import { ContactForm } from "@/components/ContactForm";
import { alternatesFor } from "@/lib/i18n/routes";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema, intlPath, fromMeta } from "@/lib/schema";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    title: isEn
      ? "Google Ads in Spain for Foreign Companies"
      : "Google Ads Espagne : entreprises étrangères",
    description: isEn
      ? "Google Ads in Spain for foreign companies: campaign structure, Spanish keywords, how to estimate CPC, landing pages and tracking before you spend a euro."
      : "Google Ads en Espagne pour entreprises étrangères : structure de campagne, mots-clés espagnols, estimation du CPC, pages d'atterrissage et suivi des ventes.",
    alternates: alternatesFor(`/${lang}/google-ads-spain-foreign-companies/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/google-ads-spain-foreign-companies/`,
    },
    openGraph: {
      title: isEn
        ? "Google Ads in Spain for Foreign Companies 2026 | Mkt Web 360"
        : "Google Ads en Espagne pour Entreprises Étrangères 2026 | Mkt Web 360",
      description: isEn
        ? "Practical guide: how to run Google Ads in Spain without wasting budget. How to estimate CPCs, campaign structure and management-fee models explained."
        : "Guide pratique : comment diffuser Google Ads en Espagne sans gaspiller le budget. Estimation du CPC, structure de campagne et modèles d'honoraires expliqués.",
      images: [{ url: "https://www.mktweb360.com/og-sem.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function GoogleAdsSpainPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const isEn = lang === "en";

  const sections = isEn
    ? [
        {
          title: "What Makes Google Ads in Spain Different",
          content: "Spanish Google Ads campaigns should not be a copy of your UK or French ones. Search intent and wording differ: users often include location qualifiers (‘en Madrid’, ‘para empresas’, ‘empresas españolas’) that call for specific match type choices, and costs depend on the auction for each keyword, not on the country alone. We do not quote a country-level CPC comparison here because we have no verified source for one; the reliable way to size it is to check your own keywords in Google Keyword Planner (see the section below). Running a copy-paste of your existing campaigns translated into Spanish will usually underperform, because the keywords, ads and landing pages need to be built for how Spanish users search.",
        },
        {
          title: "Campaign Structure for Foreign Companies in Spain",
          content: "A structure we recommend for a foreign company entering the Spanish market (this is our approach, not an official rule): start with a single Search campaign targeting your core commercial keywords in Spanish. Begin with exact and phrase match so you control which searches you pay for, and review the search terms report before opening up to broader matching. Create separate ad groups by intent: informational (‘qué es X’), commercial (‘precio X España’), and transactional (‘contratar X Madrid’). Use location targeting by region initially, based on where your customers are, then expand as you gather data.",
        },
        {
          title: "How to Estimate Your CPC in Spain",
          content: "Cost per click depends on your sector, keywords, competition and quality of your ads and landing page, so any fixed table of ‘average CPCs by sector’ can mislead. Instead, use Google’s own Keyword Planner: it gives you historical metrics and forecasts for the keywords and location you choose, including estimated bid ranges. Set the location to Spain and the language to Spanish, enter your real keywords and compare. Treat the numbers as estimates, not promises: the actual cost is set in the auction. Source: Google Ads Help, ‘Use Keyword Planner’ (support.google.com/google-ads/answer/7337243) and ‘About Keyword Planner forecasts’ (support.google.com/google-ads/answer/3022575).",
        },
        {
          title: "Management Fees: Percentage of Spend or Fixed Fee",
          content: "Many agencies charge a percentage of ad spend as a management fee; figures such as 15-20% are commonly quoted in the market, but this is a market reference, not our rate, and it varies by agency. As an illustration only: at a 15% fee, a €5,000/month budget would mean €750 per month going to the agency rather than to Google. A percentage model can create a misaligned incentive, because the agency earns more when you spend more, not when you convert more efficiently. The alternative is a fixed monthly management fee regardless of budget. Ask every agency you speak with whether it charges a percentage of spend, and calculate the annual cost at your planned budget. At Mkt Web 360 we quote custom fees after a free diagnosis.",
        },
        {
          title: "Spanish Landing Pages — Why Your Current Pages May Not Convert",
          content: "A frequent cause of wasted Google Ads budget for foreign companies in Spain, in our experience: sending Spanish traffic to pages not adapted to the Spanish market. Trust signals worth including: a local phone number (Spanish format +34), a Spanish address or at minimum a mention of Spain, pricing in euros, testimonials from Spanish companies (only real and authorised ones), and content that reflects knowledge of Spanish market conditions. Conversion rates vary widely by sector and offer, so we do not give a benchmark; before scaling budget, measure the conversion rate of your Spanish landing page against your own targets.",
        },
        {
          title: "Conversion Tracking — The Non-Negotiable First Step",
          content: "Never launch Google Ads in Spain — or anywhere — without conversion tracking. Conversion tracking tells Google’s algorithm which clicks lead to results, enabling Smart Bidding to optimise toward actual business outcomes rather than clicks. Minimum setup before launch: form submission tracking, phone call tracking (relevant if your customers prefer to call), and if applicable, purchase or quote request tracking. Legal note: in Spain, analytics and advertising cookies require valid consent before they are set (LSSI art. 22.2 and the AEPD cookie guide), so configure your consent banner and Consent Mode correctly.",
        },
        {
          title: "Realistic Results Timeline — Google Ads in Spain",
          content: "Indicative timeline (not a guarantee; it depends on sector, budget and volume of conversions). Week 1-2: campaign goes live, initial data collection, close monitoring. Week 3-4: first conversion data, bid adjustments, negative keyword refinement. Month 2: consider Smart Bidding once you have enough conversion data; Google recommends a sufficient volume of conversions before switching, so check the current guidance for your bid strategy in Google Ads Help. Month 3: optimisation based on search term reports, audience insights and device performance. Month 4-6: scaling what works, pausing what does not, testing new ad formats. Google Ads can deliver traffic faster than SEO, but the learning period needs budget and patience to optimise properly.",
        },
      ]
    : [
        {
          title: "Ce Qui Rend Google Ads en Espagne Différent",
          content: "Les campagnes Google Ads pour l'Espagne ne doivent pas être une copie de vos campagnes britanniques ou françaises. L'intention de recherche et le vocabulaire diffèrent : les utilisateurs ajoutent souvent des qualificatifs de localisation (« en Madrid », « para empresas ») qui demandent des choix de correspondance spécifiques, et les coûts dépendent de l'enchère de chaque mot-clé, pas seulement du pays. Nous ne donnons pas de comparaison de CPC entre pays car nous n'avons pas de source vérifiée ; la bonne méthode consiste à vérifier vos propres mots-clés dans le Planificateur de mots clés Google (voir ci-dessous). Copier-coller vos campagnes traduites en espagnol sous-performera généralement.",
        },
        {
          title: "Structure de Campagne pour Entreprises Étrangères en Espagne",
          content: "Structure que nous recommandons pour une entreprise étrangère entrant sur le marché espagnol (c'est notre approche, pas une règle officielle) : commencez par une seule campagne Search ciblant vos mots-clés commerciaux principaux en espagnol. Démarrez avec la correspondance exacte et l'expression pour maîtriser les recherches que vous payez, et examinez le rapport des termes de recherche avant d'élargir. Créez des groupes d'annonces séparés par intention : informationnelle, commerciale et transactionnelle. Ciblez d'abord par région selon l'emplacement de vos clients, puis élargissez avec les données.",
        },
        {
          title: "Comment Estimer Votre CPC en Espagne",
          content: "Le coût par clic dépend du secteur, des mots-clés, de la concurrence et de la qualité de vos annonces et de votre page d'atterrissage ; un tableau fixe de « CPC moyens par secteur » peut donc induire en erreur. Utilisez plutôt le Planificateur de mots clés de Google : il fournit des métriques historiques et des prévisions pour les mots-clés et la zone choisis, avec des fourchettes d'enchères estimées. Choisissez l'Espagne et l'espagnol, saisissez vos vrais mots-clés et comparez. Ce sont des estimations, pas des promesses : le coût réel se fixe aux enchères. Source : Aide Google Ads, « Utiliser le Planificateur de mots clés » (support.google.com/google-ads/answer/7337243) et « À propos des prévisions du Planificateur » (support.google.com/google-ads/answer/3022575).",
        },
        {
          title: "Honoraires de Gestion : Pourcentage des Dépenses ou Forfait Fixe",
          content: "Beaucoup d'agences facturent un pourcentage des dépenses publicitaires ; des chiffres comme 15 à 20 % sont couramment cités sur le marché, mais c'est une référence de marché, pas notre tarif, et cela varie selon les agences. À titre d'illustration uniquement : à 15 %, un budget de 5 000 €/mois signifie 750 € par mois pour l'agence au lieu de Google. Un modèle au pourcentage peut créer une incitation mal alignée : l'agence gagne plus quand vous dépensez plus, pas quand vous convertissez mieux. L'alternative : des honoraires mensuels fixes indépendants du budget. Demandez à chaque agence si elle facture un pourcentage des dépenses et calculez le coût annuel à votre budget. Chez Mkt Web 360, nous établissons un devis sur mesure après un diagnostic gratuit.",
        },
        {
          title: "Pages d'Atterrissage Espagnoles — Pourquoi Vos Pages Actuelles Peuvent Ne Pas Convertir",
          content: "Une cause fréquente de gaspillage de budget Google Ads pour les entreprises étrangères en Espagne, selon notre expérience : envoyer du trafic espagnol vers des pages non adaptées au marché espagnol. Signaux de confiance utiles : un numéro de téléphone local (format espagnol +34), une adresse espagnole ou au moins une mention de l'Espagne, les prix en euros, des témoignages d'entreprises espagnoles (uniquement réels et autorisés) et un contenu reflétant la connaissance du marché. Les taux de conversion varient beaucoup selon le secteur et l'offre ; nous ne donnons donc pas de référence : avant d'augmenter le budget, mesurez le taux de conversion de votre page espagnole par rapport à vos propres objectifs.",
        },
        {
          title: "Suivi des Conversions — L'Étape Non Négociable",
          content: "Ne lancez jamais Google Ads en Espagne sans suivi des conversions. Configuration minimale avant le lancement : suivi des soumissions de formulaires, suivi des appels téléphoniques (pertinent si vos clients préfèrent appeler) et, si applicable, suivi des achats ou demandes de devis. Note légale : en Espagne, les cookies d'analyse et de publicité exigent un consentement valide avant d'être déposés (LSSI art. 22.2 et guide cookies de l'AEPD) ; configurez correctement votre bandeau de consentement et le Consent Mode.",
        },
        {
          title: "Calendrier de Résultats Réalistes — Google Ads en Espagne",
          content: "Calendrier indicatif (sans garantie ; il dépend du secteur, du budget et du volume de conversions). Semaine 1-2 : mise en ligne, collecte de données initiales, suivi rapproché. Semaine 3-4 : premières données de conversion, ajustements d'enchères, affinage des mots-clés négatifs. Mois 2 : envisager les enchères intelligentes une fois les données de conversion suffisantes ; Google recommande un volume suffisant de conversions avant de basculer, vérifiez les consignes actuelles dans l'Aide Google Ads. Mois 3 : optimisation basée sur les rapports de termes de recherche. Mois 4-6 : montée en charge de ce qui fonctionne. Google Ads peut apporter du trafic plus vite que le SEO, mais la phase d'apprentissage demande du budget et de la patience.",
        },
      ];

  return (
    <>
      <section className="mw-skin-hero text-white py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <JsonLd data={serviceSchema({ lang, path: intlPath(lang, "google-ads-spain-foreign-companies"), ...fromMeta(await generateMetadata({ params })) })} />
          <Breadcrumbs
            lang={lang}
            items={[
              { label: isEn ? "Home" : "Accueil", href: `/${lang}/` },
              { label: isEn ? "Blog" : "Blog", href: `/${lang}/blog/` },
              { label: isEn ? "Google Ads in Spain" : "Google Ads en Espagne" },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            {isEn
              ? "Google Ads in Spain for Foreign Companies"
              : "Google Ads Espagne : entreprises étrangères"}
          </h1>
          <p className="text-xl text-primary-200">
            {isEn
              ? "What you need to know before spending a single euro on Google Ads in the Spanish market."
              : "Ce que vous devez savoir avant de dépenser un seul euro sur Google Ads sur le marché espagnol."}
          </p>
        </div>
      </section>

      <BlogBanner lang={lang} />

      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto space-y-14">
          {sections.map((s, i) => (
            <div key={i}>
              <h2 className="text-2xl font-bold text-primary-700 mb-4">{s.title}</h2>
              <p className="text-gray-600 leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 px-4 bg-primary-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary-700 mb-4">
            {isEn
              ? "Ready to Launch Google Ads in Spain?"
              : "Prêt à Lancer Google Ads en Espagne ?"}
          </h2>
          <p className="text-gray-600 mb-8">
            {isEn
              ? "Fixed management fee. No commission on spend. English-speaking team. Free account audit."
              : "Honoraires de gestion fixes. Sans commission sur les dépenses. Équipe francophone. Audit de compte gratuit."}
          </p>
          <ContactForm formType={`${lang}-google-ads-spain`} />
        </div>
      </section>

      <RelatedArticles lang={lang} currentSlug="google-ads-spain-foreign-companies" />
    </>
  );
}
