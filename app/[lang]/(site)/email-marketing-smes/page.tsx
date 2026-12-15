import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ogImagesIntl } from "@/lib/og";
import { BlogBanner } from "@/components/BlogBanner";
import { alternatesFor } from "@/lib/i18n/routes";
import { AuthorByline } from "@/components/AuthorByline";
import { IntlArticleJsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const isEn = lang === "en";
  return {
    title: isEn
      ? "Email Marketing for SMEs: First Steps"
      : "Email marketing pour les PME : premiers pas",
    description: isEn
      ? "Email marketing guide for SMEs. How to get started, which tools to use, how to build your list and design campaigns that convert. Real results."
      : "Email marketing pour PME : bâtir votre liste de zéro, choisir l'outil, les emails à envoyer, des objets qui donnent envie d'ouvrir et les métriques à suivre.",
    alternates: alternatesFor(`/${lang}/email-marketing-smes/`) ?? {
      canonical: `https://www.mktweb360.com/${lang}/email-marketing-smes/`,
    },
    openGraph: {
      images: ogImagesIntl("email-marketing-smes"),
      title: isEn
        ? "Email Marketing for SMEs: First Steps and Strategy Guide | Mkt Web 360"
        : "Email Marketing pour les PME : Guide des Premiers Pas et Stratégie | Mkt Web 360",
      description: isEn
        ? "Email marketing guide for SMEs. How to get started, which tools to use, how to build your list and design campaigns that convert."
        : "Guide d'email marketing pour les PME. Comment commencer, quels outils utiliser, comment construire votre liste et concevoir des campagnes qui convertissent.",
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
            { label: isEn ? "Email Marketing for SMEs" : "Email Marketing pour les PME" },
          ]}
        />
        <p className="text-sm text-accent-500 font-semibold mb-2">
          {isEn ? "Email Marketing" : "Email Marketing"}
        </p>
        <IntlArticleJsonLd lang={lang} slug="email-marketing-smes" headline={isEn ? "Email marketing for SMEs: a first-steps guide to start selling by email" : "Email marketing pour les PME : guide des premiers pas pour commencer à vendre par email"} image="/og-email-marketing-pymes.jpg" />
        <h1 className="text-4xl font-bold text-primary-600 mb-4 leading-tight">
          {isEn
            ? "Email marketing for SMEs: a first-steps guide to start selling by email"
            : "Email marketing pour les PME : guide des premiers pas pour commencer à vendre par email"}
        </h1>
        <AuthorByline lang={lang} block />
        <p className="text-xl text-gray-500 mb-8 leading-relaxed">
          {isEn
            ? "Email is a channel you own, with no intermediaries, and a good base for selling. This guide explains how to start from scratch, which tools to use and how to design campaigns that lead to a concrete action."
            : "L\'email est un canal qui vous appartient, sans intermédiaires, et une bonne base pour vendre. Ce guide explique comment démarrer de zéro, quels outils utiliser et comment concevoir des campagnes qui mènent à une action concrète."}
        </p>

        <div className="text-gray-700 space-y-6 leading-relaxed">
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? 'Why email is still a good base for an SME' : "Pourquoi l'email reste une bonne base pour une PME"}
            </h2>
            <p className="mb-4">
              {isEn ? 'When someone gives you their address, they authorise you to write to them directly: no social media algorithm, no paying per impression. That list is an asset you own, unlike followers, which belong to the platform. For an SME it has a practical advantage too: one person can run a useful email programme in a few hours a month, as long as it rests on a few well-thought pieces rather than improvised sends.' : "Quand quelqu'un vous donne son adresse, il vous autorise à lui écrire directement : pas d'algorithme de réseau social, pas de paiement à l'impression. Cette liste est un actif qui vous appartient, contrairement aux abonnés, qui appartiennent à la plateforme. Pour une PME, c'est aussi pratique : une seule personne peut tenir un programme d'email utile en quelques heures par mois, à condition de s'appuyer sur quelques pièces bien pensées plutôt que sur des envois improvisés."}
            </p>
            <p className="mb-4">
              {isEn ? 'There is no universal return figure we can give you: it depends on the sector, the quality of the list and what you send. That is why we measure each programme with its own data (see the metrics section) instead of promising a percentage.' : "Il n'existe pas de chiffre de rendement universel que nous puissions vous donner : il dépend du secteur, de la qualité de la liste et de ce que vous envoyez. C'est pourquoi nous mesurons chaque programme avec ses propres données (voir la section métriques) au lieu de promettre un pourcentage."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? 'Building the list: with permission and a reason to subscribe' : "Construire la liste : avec consentement et une raison de s'abonner"}
            </h2>
            <p className="mb-4">
              {isEn ? 'A small list of genuinely interested people is worth more than a large one of cold contacts. And in Spain there is a precondition: sending commercial emails requires prior consent (article 21 of the LSSI, in addition to the GDPR), with the exceptions the law provides for existing customers and similar products, and a simple, free way to unsubscribe in every send. That is why contacts “from somewhere else” are not imported.' : "Une petite liste de personnes réellement intéressées vaut plus qu'une grande liste de contacts froids. Et en Espagne il y a une condition préalable : l'envoi de communications commerciales par email exige un consentement préalable (article 21 de la LSSI, en plus du RGPD), avec les exceptions prévues par la loi pour les clients actuels et les produits similaires, et un moyen simple et gratuit de se désabonner dans chaque envoi. C'est pourquoi on n'importe pas de contacts « venus d'ailleurs »."}
            </p>
            <ul className="list-disc pl-6 mb-4 leading-relaxed space-y-2">
              <li>{isEn ? <><strong>Form on your website</strong> with a concrete promise of what the person will receive and how often, the first layer of data protection information and a commercial-communications consent checkbox separate from anything else.</> : <><strong>Formulaire sur votre site</strong> avec une promesse concrète de ce que la personne recevra et à quelle fréquence, la première couche d&apos;information sur la protection des données et une case de consentement aux communications commerciales distincte de tout autre.</>}</li>
              <li>{isEn ? <><strong>Free resource</strong> (guide, checklist, template) in exchange for the email, directly related to what you sell. If it attracts people who are not your ideal client, the list grows but does not sell.</> : <><strong>Ressource gratuite</strong> (guide, checklist, modèle) en échange de l&apos;email, directement liée à ce que vous vendez. Si elle attire des gens qui ne sont pas votre client idéal, la liste grandit mais ne vend pas.</>}</li>
              <li>{isEn ? <><strong>Existing clients:</strong> invite them to subscribe and record when and how they gave permission.</> : <><strong>Clients existants :</strong> invitez-les à s&apos;abonner et conservez la trace de quand et comment ils ont donné leur accord.</>}</li>
              <li>{isEn ? <><strong>In person:</strong> if you have premises, a form at the counter with the same legal information and the same separate consent.</> : <><strong>En personne :</strong> si vous avez un local, un formulaire au comptoir avec la même information légale et le même consentement distinct.</>}</li>
            </ul>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? 'Choosing a tool: criteria, not a ranking' : 'Choisir un outil : des critères, pas un classement'}
            </h2>
            <p className="mb-4">
              {isEn ? 'Platforms such as Mailchimp, Brevo, MailerLite or ActiveCampaign are fine to start with. The limits and prices of their free and paid plans change often, so we do not fix them here: always check their website before deciding. These are the criteria we do apply:' : 'Des plateformes comme Mailchimp, Brevo, MailerLite ou ActiveCampaign conviennent pour démarrer. Les limites et les prix de leurs offres gratuites et payantes changent souvent, nous ne les fixons donc pas ici : consultez toujours leur site avant de décider. Voici les critères que nous appliquons :'}
            </p>
            <ul className="list-disc pl-6 mb-4 leading-relaxed space-y-2">
              <li>{isEn ? <>Double confirmation of the subscription and automatic handling of unsubscribes.</> : <>Double confirmation de l&apos;inscription et gestion automatique des désabonnements.</>}</li>
              <li>{isEn ? <>Domain authentication (SPF, DKIM and DMARC), without forcing you to send from the platform&apos;s generic domain.</> : <>Authentification du domaine (SPF, DKIM et DMARC), sans vous obliger à envoyer depuis le domaine générique de la plateforme.</>}</li>
              <li>{isEn ? <>Segmentation and automations (welcome, follow-up, re-engagement) without having to upgrade plan in the first month.</> : <>Segmentation et automatisations (bienvenue, suivi, réactivation) sans devoir changer d&apos;offre dès le premier mois.</>}</li>
              <li>{isEn ? <>Data processing that fits your privacy policy: the tool is a processor and must be listed there, with its location and safeguards.</> : <>Un traitement des données conforme à votre politique de confidentialité : l&apos;outil est un sous-traitant et doit y figurer, avec sa localisation et ses garanties.</>}</li>
              <li>{isEn ? <>You can export your list whenever you want. It is yours.</> : <>Vous pouvez exporter votre liste quand vous voulez. Elle est à vous.</>}</li>
            </ul>
          </section>

          <BlogBanner lang={lang} />

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? 'Deliverability: getting email into the inbox' : 'Délivrabilité : arriver dans la boîte de réception'}
            </h2>
            <p className="mb-4">
              {isEn ? <>A well-written email is useless if it ends up in spam. Google&apos;s <a href="https://support.google.com/mail/answer/81126" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">sender guidelines</a> ask all senders to authenticate their domain with SPF or DKIM and keep the reported spam rate below 0.3% in Postmaster Tools; senders of more than 5,000 messages a day to Gmail also need SPF, DKIM and DMARC, and marketing emails must include one-click unsubscribe and a visible unsubscribe link. An SME probably will not reach that volume, but applying the same rules is the safest way to protect the reputation of your domain.</> : <>Un email bien écrit ne sert à rien s&apos;il finit en spam. Les <a href="https://support.google.com/mail/answer/81126" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">directives pour les expéditeurs</a> de Google demandent à tous les expéditeurs d&apos;authentifier leur domaine avec SPF ou DKIM et de maintenir le taux de spam signalé sous 0,3 % dans Postmaster Tools ; ceux qui envoient plus de 5 000 messages par jour à Gmail doivent aussi avoir SPF, DKIM et DMARC, et les emails marketing doivent inclure le désabonnement en un clic et un lien de désabonnement visible. Une PME n&apos;atteindra probablement pas ce volume, mais appliquer les mêmes règles est le moyen le plus sûr de protéger la réputation de votre domaine.</>}
            </p>
            <p className="mb-4">
              {isEn ? 'In practice: authenticate the domain before the first send, start with low volumes and your most active contacts and grow gradually (what the industry calls warming up the domain), and regularly clean out contacts who do not engage.' : "En pratique : authentifier le domaine avant le premier envoi, commencer avec de petits volumes et vos contacts les plus actifs puis monter progressivement (ce que le secteur appelle chauffer le domaine), et nettoyer régulièrement les contacts qui n'interagissent pas."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? 'Which emails to send: a sequence, not a one-off newsletter' : 'Quels emails envoyer : une séquence, pas une newsletter isolée'}
            </h2>
            <ul className="list-disc pl-6 mb-4 leading-relaxed space-y-2">
              <li>{isEn ? <><strong>Welcome:</strong> the first email after subscribing. It introduces who you are, confirms what the person will receive and delivers the promised resource.</> : <><strong>Bienvenue :</strong> le premier email après l&apos;inscription. Il présente qui vous êtes, confirme ce que la personne recevra et livre la ressource promise.</>}</li>
              <li>{isEn ? <><strong>Regular newsletter:</strong> useful content at a frequency you can sustain. Its job is to maintain the relationship and trust.</> : <><strong>Newsletter périodique :</strong> un contenu utile à une fréquence que vous pouvez tenir. Son rôle est d&apos;entretenir la relation et la confiance.</>}</li>
              <li>{isEn ? <><strong>Follow-up (nurturing):</strong> a short series for someone who showed interest in a service or downloaded a resource, with a clear next step.</> : <><strong>Suivi (nurturing) :</strong> une courte série pour qui a montré de l&apos;intérêt pour un service ou téléchargé une ressource, avec une prochaine étape claire.</>}</li>
              <li>{isEn ? <><strong>Promotional:</strong> offers and launches, in moderation. If everything is a promotion, people unsubscribe.</> : <><strong>Promotionnels :</strong> offres et lancements, avec modération. Si tout est promotion, les gens se désabonnent.</>}</li>
              <li>{isEn ? <><strong>Re-engagement:</strong> for inactive subscribers or customers. If they do not respond after one or two attempts, it is better to remove them than to keep sending.</> : <><strong>Réactivation :</strong> pour les abonnés ou clients inactifs. S&apos;ils ne répondent pas après une ou deux tentatives, mieux vaut les retirer que continuer à envoyer.</>}</li>
            </ul>
            <p className="mb-4">
              {isEn ? 'Every send should answer one question: what does the reader do after reading it? If there is no clear action, the email is not ready.' : "Chaque envoi doit répondre à une question : que fait le lecteur après l'avoir lu ? S'il n'y a pas d'action claire, l'email n'est pas prêt."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? 'Subject lines that get opened' : 'Des objets qui se font ouvrir'}
            </h2>
            <p className="mb-4">
              {isEn ? 'The subject line decides whether people open or ignore the email. Concrete subjects work better than vague ones, as do those that promise something useful without exaggerating and that genuinely reflect the content: a misleading subject raises opens once and raises unsubscribes and spam complaints afterwards. Avoid spam style (capitals, too many exclamation marks, money promises) and test two versions on a small part of the list before sending to the rest.' : "L'objet décide si l'on ouvre ou ignore l'email. Les objets concrets fonctionnent mieux que les vagues, tout comme ceux qui promettent quelque chose d'utile sans exagérer et qui reflètent vraiment le contenu : un objet trompeur fait monter les ouvertures une fois, puis les désabonnements et les signalements en spam. Évitez le style spam (majuscules, trop de points d'exclamation, promesses d'argent) et testez deux versions sur une petite partie de la liste avant d'envoyer au reste."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? 'Metrics: what to measure and what to do with each' : 'Métriques : quoi mesurer et quoi en faire'}
            </h2>
            <ul className="list-disc pl-6 mb-4 leading-relaxed space-y-2">
              <li>{isEn ? <><strong>Clicks and conversions:</strong> the ones that matter most. Clicks measure real interest in the content; conversions show whether the email moves people to a business action (booking, purchase, enquiry).</> : <><strong>Clics et conversions :</strong> les plus importants. Les clics mesurent l&apos;intérêt réel pour le contenu ; les conversions montrent si l&apos;email mène à une action commerciale (réservation, achat, demande).</>}</li>
              <li>{isEn ? <><strong>Opens:</strong> use with caution. Some email clients preload images and can inflate this figure, so it is useful for comparing your own sends, not as an absolute measure.</> : <><strong>Ouvertures :</strong> à utiliser avec prudence. Certains clients de messagerie préchargent les images et peuvent gonfler ce chiffre ; il sert à comparer vos propres envois, pas comme mesure absolue.</>}</li>
              <li>{isEn ? <><strong>Unsubscribes and spam complaints:</strong> the thermometer of list health. If they rise, you are sending too much, something irrelevant, or to people who do not remember subscribing.</> : <><strong>Désabonnements et signalements en spam :</strong> le thermomètre de la santé de la liste. S&apos;ils montent, vous envoyez trop, quelque chose de peu pertinent, ou à des gens qui ne se souviennent pas de s&apos;être abonnés.</>}</li>
              <li>{isEn ? <><strong>Bounces:</strong> emails that fail because the address does not exist are cleaned immediately.</> : <><strong>Rebonds :</strong> les emails qui échouent car l&apos;adresse n&apos;existe pas sont nettoyés immédiatement.</>}</li>
              <li>{isEn ? <><strong>Revenue per email:</strong> the business metric. Measured with UTM parameters on links and conversions in GA4.</> : <><strong>Revenu par email :</strong> la métrique business. Elle se mesure avec des paramètres UTM sur les liens et des conversions dans GA4.</>}</li>
            </ul>
            <p className="mb-4">
              {isEn ? 'We do not give market averages as targets: every list is different and the useful benchmark is your own month-on-month progress.' : "Nous ne donnons pas de moyennes du marché comme objectifs : chaque liste est différente et la référence utile est votre propre évolution d'un mois à l'autre."}
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-primary-600 mb-4">
              {isEn ? 'Sources' : 'Sources'}
            </h2>
            <ul className="list-disc pl-6 text-gray-600 leading-relaxed space-y-1">
              <li><a href="https://support.google.com/mail/answer/81126" className="text-accent-500 hover:underline" target="_blank" rel="noopener noreferrer">Google: email sender guidelines (Gmail)</a></li>
            </ul>
          </section>

          <div className="mw-skin-cta text-white rounded-3xl p-8 my-2 text-center">
            <h2 className="text-2xl font-bold mb-3">
              {isEn ? "Do you need help with your digital marketing?" : "Besoin d'aide avec votre marketing digital ?"}
            </h2>
            <p className="text-primary-200 mb-6">
              {isEn
                ? "Tell us about your project and we will get back to you in less than 24 hours."
                : "Parlez-nous de votre projet et nous vous répondrons en moins de 24 heures."}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`/${lang}/contact/`}
                className="bg-accent-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-accent-600 transition-colors"
              >
                {isEn ? "Contact us" : "Nous contacter"}
              </a>
              <a
                href={`/${lang}/${lang === "en" ? "email-marketing-campaigns" : "campagnes-email-marketing"}/`}
                className="border-2 border-white text-white px-6 py-3 rounded-full font-semibold hover:bg-white/10 transition-colors"
              >
                {isEn ? "See Email Marketing service" : "Voir le service Email Marketing"}
              </a>
            </div>
          </div>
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
