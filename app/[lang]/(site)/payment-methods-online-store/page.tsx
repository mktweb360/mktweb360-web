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
      ? "Payment Methods for Online Stores"
      : "Méthodes de paiement pour boutiques en ligne",
    description: isEn
      ? "Which payment gateways to use for your online store, how to configure them and which buyers prefer."
      : "Quelles passerelles de paiement utiliser pour votre boutique en ligne, comment les configurer et lesquelles les acheteurs préfèrent.",
    openGraph: openGraphIntl(lang, "payment-methods-online-store"),
    alternates: alternatesFor(`/${lang}/${lang === "en" ? "payment-methods-online-store" : "methodes-paiement-boutique-en-ligne"}/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/${lang === "en" ? "payment-methods-online-store" : "methodes-paiement-boutique-en-ligne"}/`,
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
            { label: isEn ? "Payment methods" : "Méthodes de paiement" },
          ]}
        />
        <p className="text-sm text-accent-500 font-semibold mb-2">Ecommerce</p>
        <IntlArticleJsonLd lang={lang} slug="payment-methods-online-store" headline={isEn ? "Payment methods for online stores: which ones to install and how to configure them" : "Méthodes de paiement pour boutiques en ligne : lesquelles installer et comment les configurer"} image="/og-metodos-pago-tienda-online-espana.jpg" />
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn
            ? "Payment methods for online stores: which ones to install and how to configure them"
            : "Méthodes de paiement pour boutiques en ligne : lesquelles installer et comment les configurer"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn
            ? "The payment methods available in your online store directly determine your conversion rate. This guide explains which gateways to use, how to configure them and which buyers prefer."
            : "Les méthodes de paiement disponibles dans votre boutique en ligne déterminent directement votre taux de conversion. Ce guide explique quelles passerelles utiliser, comment les configurer et lesquelles les acheteurs préfèrent."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn
            ? "Which payment methods online buyers prefer"
            : "Quelles méthodes de paiement les acheteurs en ligne préfèrent"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "The payment methods most used for online purchases in Europe are cards (Visa, Mastercard), digital wallets (PayPal, Apple Pay, Google Pay), bank transfer and, increasingly, instalment payments (Klarna, Sequra and similar). The exact shares vary by country and by study, so check which methods your own customers use. Not offering a buyer's preferred method is a common cause of checkout abandonment."
            : "Les méthodes de paiement les plus utilisées pour les achats en ligne en Europe sont les cartes (Visa, Mastercard), les portefeuilles numériques (PayPal, Apple Pay, Google Pay), le virement bancaire et, de plus en plus, le paiement échelonné (Klarna, Sequra et similaires). Les parts exactes varient selon le pays et l'étude : vérifiez quelles méthodes utilisent vos propres clients. Ne pas proposer la méthode préférée d'un acheteur est une cause fréquente d'abandon au paiement."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn
            ? "Stripe: the most complete option for online stores"
            : "Stripe : l'option la plus complète pour les boutiques en ligne"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Stripe is a widely used payment gateway for European online stores. It supports cards, Apple Pay, Google Pay, SEPA direct debit and many local methods. According to its Spanish pricing page, the standard rate for EEA cards is 1.5% + 0.25€ per transaction, with no setup fee; other cards and methods have different rates, so check its current pricing. WooCommerce and Shopify both have official Stripe plugins."
            : "Stripe est une passerelle de paiement très utilisée par les boutiques en ligne européennes. Elle prend en charge les cartes, Apple Pay, Google Pay, le débit SEPA et de nombreuses méthodes locales. Selon sa page de tarifs en Espagne, le tarif standard pour les cartes de l'EEE est de 1,5% + 0,25€ par transaction, sans frais d'installation ; les autres cartes et méthodes ont d'autres tarifs, consultez donc sa grille actuelle. WooCommerce et Shopify ont tous deux des plugins Stripe officiels."}
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Stripe's hosted checkout (Stripe Checkout) provides a conversion-optimised payment page that automatically displays the most relevant payment methods based on the customer's device and location. For mobile users, this means Apple Pay or Google Pay appears automatically, reducing the payment friction to a single tap."
            : "Le checkout hébergé de Stripe (Stripe Checkout) fournit une page de paiement optimisée pour la conversion qui affiche automatiquement les méthodes de paiement les plus pertinentes selon l'appareil et la localisation du client. Pour les utilisateurs mobiles, cela signifie qu'Apple Pay ou Google Pay apparaît automatiquement, réduisant la friction de paiement à un seul appui."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn
            ? "PayPal, Apple Pay and Google Pay"
            : "PayPal, Apple Pay et Google Pay"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "PayPal remains important for buyer confidence — many buyers feel more protected using PayPal. According to its Spanish business fees page, domestic payments received in Spain cost 2.90% + 0.35€, with extra percentages for payments from outside the EEA; card-processing plans have other rates, so check its current fees. Apple Pay and Google Pay can be enabled through Stripe's payment element."
            : "PayPal reste important pour la confiance des acheteurs — de nombreux acheteurs se sentent plus protégés avec PayPal. Selon sa page de tarifs professionnels en Espagne, les paiements nationaux reçus en Espagne coûtent 2,90% + 0,35€, avec des pourcentages supplémentaires pour les paiements hors EEE ; les formules de traitement de cartes ont d'autres tarifs, consultez donc ses frais actuels. Apple Pay et Google Pay peuvent être activés via le payment element de Stripe."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn
            ? "Instalment payments: Klarna and Sequra"
            : "Paiement en plusieurs fois : Klarna et Sequra"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Buy-now-pay-later (BNPL) can raise average order value and conversion for higher-value purchases, though results depend on the store. Klarna (available across Europe) and Sequra (strong in Spain and Italy) let buyers split payments into 3–12 monthly instalments. The store receives full payment immediately; the BNPL provider assumes the credit risk. Commissions vary by provider and contract: ask each one for its current rates."
            : "Le paiement fractionné (BNPL) peut augmenter la valeur moyenne des commandes et la conversion pour les achats plus élevés, selon la boutique. Klarna (disponible dans toute l'Europe) et Sequra (fort en Espagne et en Italie) permettent aux acheteurs de diviser les paiements en 3 à 12 mensualités. La boutique reçoit le paiement intégral immédiatement ; le prestataire BNPL assume le risque de crédit. Les commissions varient selon le prestataire et le contrat : demandez à chacun ses tarifs actuels."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn
            ? "Real commissions of each payment gateway"
            : "Commissions réelles de chaque passerelle de paiement"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "For a single 1,000€ sale at the published standard rates: Stripe (EEA card) ≈ 15.25€ and PayPal (domestic payment in Spain) ≈ 29.35€. Rates change and your contract may differ, so run the numbers with your own average ticket and volume before choosing a primary gateway; the difference matters more as volume grows."
            : "Pour une vente unique de 1 000€ aux tarifs standard publiés : Stripe (carte EEE) ≈ 15,25€ et PayPal (paiement national en Espagne) ≈ 29,35€. Les tarifs évoluent et votre contrat peut différer : faites le calcul avec votre panier moyen et votre volume avant de choisir une passerelle principale ; l'écart pèse davantage quand le volume augmente."}
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "A common setup for European stores: Stripe as primary gateway (cards + Apple Pay + Google Pay + SEPA), PayPal as an optional alternative for buyers who prefer it, and an instalment option such as Klarna or Sequra for higher-value purchases. Adjust it to what your own customers use."
            : "Une configuration courante pour les boutiques européennes : Stripe comme passerelle principale (cartes + Apple Pay + Google Pay + SEPA), PayPal comme alternative optionnelle pour les acheteurs qui le préfèrent, et une option de paiement échelonné comme Klarna ou Sequra pour les achats plus élevés. Adaptez-la à ce qu'utilisent vos propres clients."}
        </p>

        <BlogBanner variant="ecommerce" lang={lang} />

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
      <RelatedArticles category="Ecommerce" />
    </>
  );
}
