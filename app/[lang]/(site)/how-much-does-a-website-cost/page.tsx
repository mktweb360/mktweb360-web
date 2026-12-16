import { Breadcrumbs } from "@/components/Breadcrumbs";
import { openGraphIntl } from "@/lib/og";
import { ContactForm } from "@/components/ContactForm";
import { BlogBanner } from "@/components/BlogBanner";
import { RelatedArticles } from "@/components/RelatedArticles";
import Link from "next/link";
import { alternatesFor } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { IntlArticleJsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    title: isEn
      ? "How Much Does a Professional Website Cost?"
      : "Combien coûte un site web professionnel ?",
    description: isEn
      ? "What really influences the price of a professional website, what it should include and how to compare quotes."
      : "Ce qui influence vraiment le prix d'un site web professionnel, ce qu'il doit inclure et comment comparer les devis.",
    openGraph: openGraphIntl(lang, "how-much-does-a-website-cost"),
    alternates: alternatesFor(`/${lang}/${lang === "en" ? "how-much-does-a-website-cost" : "combien-coute-site-web"}/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/${lang === "en" ? "how-much-does-a-website-cost" : "combien-coute-site-web"}/`,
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
            { label: isEn ? "Website cost" : "Coût site web" },
          ]}
        />
        <p className="text-sm text-accent-500 font-semibold mb-2">Web Design</p>
        <IntlArticleJsonLd lang={lang} slug="how-much-does-a-website-cost" headline={isEn ? "How much does a professional website cost in 2025?" : "Combien coûte un site web professionnel en 2025 ?"} image="/og-cuanto-cuesta-pagina-web-profesional.jpg" />
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn
            ? "How much does a professional website cost in 2025?"
            : "Combien coûte un site web professionnel en 2025 ?"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn
            ? "Two quotes for websites that look alike can differ a lot. This guide explains what really influences the price, what to ask and how to compare quotes, without a one-size-fits-all price list."
            : "Deux devis pour des sites qui se ressemblent peuvent différer beaucoup. Ce guide explique ce qui influence vraiment le prix, quoi demander et comment comparer les devis, sans grille de prix universelle."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? "Why website prices vary so much" : "Pourquoi les prix des sites web varient autant"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "The price depends on the technology used, whether the design is custom or templated, the number of pages and sections, who writes the content, whether an existing site must be migrated, integrations required (payments, CRM, booking systems) and ongoing support."
            : "Le prix dépend de la technologie utilisée, du fait que le design soit personnalisé ou basé sur un modèle, du nombre de pages et de sections, de qui rédige les contenus, de la nécessité de migrer un site existant, des intégrations requises (paiements, CRM, systèmes de réservation) et du support continu."}
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Another major factor is who builds it. A freelancer or a very small agency offers direct contact but a single person's capacity; a larger agency has more resources and processes, usually at a higher cost. Neither is inherently better; it depends on the scope of your project and on what is agreed in writing."
            : "Un autre facteur majeur est qui le construit. Un freelance ou une très petite agence offre un contact direct mais la capacité d'une seule personne ; une agence plus grande dispose de plus de ressources et de processus, en général à un coût supérieur. Aucun n'est intrinsèquement meilleur ; cela dépend de la portée de votre projet et de ce qui est convenu par écrit."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? "Costs that are not always in the quote" : "Coûts qui ne figurent pas toujours dans le devis"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "We do not publish a general price list for web design: a number without a defined scope is not useful for comparing. Before comparing figures, check what each quote includes. These items are often left out or renewed every year: domain and hosting (and who is the legal holder), professional email, theme or plugin licences and their renewal, maintenance (updates, backups, security), texts, photos or video if you do not supply them, and how changes after delivery are billed."
            : "Nous ne publions pas de grille de prix générale pour la création de sites : un chiffre sans périmètre défini ne permet pas de comparer. Avant de comparer des montants, vérifiez ce que chaque devis inclut. Ces éléments sont souvent exclus ou renouvelés chaque année : domaine et hébergement (et qui en est le titulaire), messagerie professionnelle, licences de thèmes ou d'extensions et leur renouvellement, maintenance (mises à jour, sauvegardes, sécurité), textes, photos ou vidéo si vous ne les fournissez pas, et facturation des modifications après la livraison."}
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "If a price looks unusually low for the scope described, ask what is NOT included. Unexpected costs usually come from hosting, domain, maintenance, updates and post-delivery support."
            : "Si un prix semble anormalement bas pour la portée décrite, demandez ce qui N'est PAS inclus. Les coûts imprévus viennent souvent de l'hébergement, du domaine, de la maintenance, des mises à jour et du support post-livraison."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? "What a professional website must include" : "Ce qu'un site web professionnel doit inclure"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "At minimum, a professional website must include: custom design (not a template), mobile-first responsive design, technical SEO from day one (meta tags, structured data, speed optimisation), a content management system you can use without technical knowledge, and attention to page speed (Google's Core Web Vitals)."
            : "Au minimum, un site web professionnel doit inclure : un design personnalisé (pas un modèle), un design responsive mobile-first, un SEO technique dès le premier jour (balises meta, données structurées, optimisation de la vitesse), un système de gestion de contenu que vous pouvez utiliser sans connaissances techniques, et une attention à la vitesse des pages (les Core Web Vitals de Google)."}
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Also insist on: security (SSL, regular backups, updates), training so you can manage the site yourself, a defined post-delivery support period, and clarity on who owns the code and domain when the project ends."
            : "Insistez également sur : la sécurité (SSL, sauvegardes régulières, mises à jour), une formation pour gérer le site vous-même, une période de support post-livraison définie, et la clarté sur qui possède le code et le domaine à la fin du projet."}
        </p>

        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? <>What Google recommends as a baseline is not expensive or mysterious: clear, unique page titles, useful descriptions, descriptive URLs, original and well-organised content, descriptive link text and a usable mobile site. It is all in Google&apos;s <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">SEO starter guide</a>, a good checklist to confirm a quote covers the basics. No website, however well built, guarantees a specific position in Google.</>
            : <>Ce que Google recommande comme base n&apos;est ni coûteux ni mystérieux : des titres de page clairs et uniques, des descriptions utiles, des URL descriptives, un contenu original et bien organisé, des textes de lien descriptifs et un site utilisable sur mobile. Tout figure dans le <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">guide de démarrage SEO de Google</a>, une bonne liste pour vérifier qu&apos;un devis couvre l&apos;essentiel. Aucun site, même bien conçu, ne garantit une position précise dans Google.</>}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? "Agency vs freelancer vs DIY: real comparison" : "Agence vs freelance vs DIY : comparaison réelle"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Website-builder platforms (Wix, Squarespace and similar): usually a lower upfront cost and quick to launch, but with limits on customisation and technical control; check the current plans on each provider's own site. They can suit a temporary or very small presence. Freelancer: direct contact, but a single point of failure — agree in writing who has access to the site and how it is maintained if they become unavailable. Agency: depends on its size; ask who exactly will do the work and what support is included after delivery."
            : "Plateformes de création de sites (Wix, Squarespace et similaires) : en général un coût initial plus faible et un lancement rapide, mais des limites de personnalisation et de contrôle technique ; consultez les offres en vigueur sur le site de chaque fournisseur. Elles peuvent convenir à une présence temporaire ou très petite. Freelance : contact direct, mais point de défaillance unique — convenez par écrit de qui a accès au site et comment il est maintenu en cas d'indisponibilité. Agence : cela dépend de sa taille ; demandez qui fera exactement le travail et quel support est inclus après la livraison."}
        </p>

        <h2 className="text-2xl font-bold text-primary-600 mt-10 mb-4">
          {isEn ? "Red flags in web design quotes" : "Red flags dans les devis de création web"}
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "Be cautious when you see: a price unusually low for the scope described (ask why), no mention of SEO in the deliverables, a proprietary CMS that locks you into the provider, no post-delivery support included, or vague descriptions with no itemised breakdown."
            : "Soyez prudent quand vous voyez : un prix anormalement bas pour la portée décrite (demandez pourquoi), aucune mention du SEO dans les livrables, un CMS propriétaire qui vous verrouille chez le prestataire, aucun support post-livraison inclus, ou des descriptions vagues sans ventilation détaillée."}
        </p>
        <p className="text-gray-600 leading-relaxed mb-4">
          {isEn
            ? "A good quote is detailed, explains what is included and what is not, has a clear timeline, and specifies ownership of the final deliverables. If a provider is vague on any of these points, that is a warning sign."
            : "Un bon devis est détaillé, explique ce qui est inclus et ce qui ne l'est pas, a un calendrier clair et précise la propriété des livrables finaux. Si un prestataire est vague sur l'un de ces points, c'est un signal d'alarme."}
        </p>

        <p className="text-gray-700 leading-relaxed mb-4">
          {isEn ? <>If you want to see how a web project is planned for a small business, read our guide to <Link href={`/${lang}/web-design-smes/`} className="text-accent-500 hover:underline">web design for SMEs</Link>.</> : <>Pour voir comment se planifie un projet web pour une petite entreprise, lisez notre guide sur <Link href={`/${lang}/web-design-smes/`} className="text-accent-500 hover:underline">la conception web pour PME</Link>.</>}
        </p>

        <BlogBanner variant="default" lang={lang} />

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
      <RelatedArticles category="Web Design" />
    </>
  );
}
