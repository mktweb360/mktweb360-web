// Landing orgánica «Auditoría gratuita de visibilidad en IA» (22/12/2026, decisión de José).
// Misma promesa y proceso que /auditoria-digital/ (informe por correo en un máximo de 24 horas laborables,
// 5 preguntas del sector a varios asistentes de IA), pero centrada solo en la IA. Sin precios ni garantías de resultado.
// Cuando el Modo IA o los informes de Search Console cambien, revisar el apartado «google».

export type LangIa = "es" | "en" | "fr";

export type LandingIaCopy = {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  home: string;
  crumb: string;
  h1: string;
  h1Accent: string;
  intro: string;
  bullets: string[];
  formTitle: string;
  formSub: string;
  messageLabel: string;
  placeholder: string;
  submit: string;
  whyTitle: string;
  why: string[];
  receiveTitle: string;
  receiveSub: string;
  deliverables: { t: string; d: string }[];
  howTitle: string;
  steps: { n: string; t: string; d: string }[];
  googleTitle: string;
  google: { before: string; link: string; mid: string; link2: string; after: string };
  moreTitle: string;
  more: { label: string; slugKey: string }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  cta: string;
  schemaName: string;
  schemaType: string;
  country: string;
  offerDesc: string;
  inLanguage: string;
};

export const LANDING_IA: Record<LangIa, LandingIaCopy> = {
  es: {
    title: "Auditoría gratuita de visibilidad en IA para empresas",
    description:
      "Descubre si ChatGPT, Gemini, Perplexity y la IA de Google citan tu web o recomiendan a tu competencia. Informe gratuito en tu correo en 24 h laborables.",
    ogTitle: "Auditoría gratuita de visibilidad en IA | Mkt Web 360",
    ogDescription:
      "Hacemos preguntas reales de tu sector a varios asistentes de IA y te enseñamos si citan tu web, a quién recomiendan en tu lugar y qué harías primero.",
    home: "Inicio",
    crumb: "Auditoría de visibilidad en IA",
    h1: "¿Te recomienda la IA cuando tus clientes preguntan?",
    h1Accent: "Compruébalo gratis, en 24 horas",
    intro:
      "Cada vez más clientes preguntan a ChatGPT, Gemini, Perplexity o al Modo IA de Google antes de contratar. Te mostramos qué responden cuando la pregunta es de tu sector, si citan tu web y a quién recomiendan en tu lugar.",
    bullets: [
      "Sin coste y sin compromiso",
      "Preguntas reales de tu sector, probadas en varios asistentes de IA",
      "Revisado por un especialista antes de enviártelo",
    ],
    formTitle: "Solicita tu auditoría de visibilidad en IA",
    formSub:
      "Te la enviamos a tu correo en un máximo de 24 horas laborables. Si la pides en fin de semana, la recibirás como tarde el lunes.",
    messageLabel: "¿A qué te dedicas y dónde están tus clientes? (opcional)",
    placeholder:
      "Cuéntanos en una frase qué ofreces y a quién (por ejemplo: «clínica dental en Valencia» o «tienda online de cosmética»). Así elegimos mejor las preguntas.",
    submit: "Quiero mi auditoría gratuita",
    whyTitle: "Por qué importa aparecer en las respuestas de la IA",
    why: [
      "Los asistentes de IA no muestran una lista de diez enlaces: responden con un texto y citan unas pocas fuentes. Si tu web no es una de ellas, el cliente que hizo la pregunta no llega a conocerte, aunque tengas buen SEO tradicional.",
      "Lo que decide si apareces no es un truco. Google lo dice con claridad: optimizar para sus funciones de IA es SEO bien hecho, con páginas indexadas, contenido útil y datos coherentes. La auditoría te dice en qué punto estás en cada asistente y qué corregirías primero.",
      "Nadie puede garantizar que aparezcas en una respuesta concreta: cambian según la pregunta, el usuario y el momento. Por eso la auditoría muestra una foto real, con ejemplos, y un plan de acciones, no promesas de posiciones.",
    ],
    receiveTitle: "Qué recibes en la auditoría",
    receiveSub: "Un informe claro, sin jerga, que puedes usar aunque no trabajes con nosotros.",
    deliverables: [
      {
        t: "La prueba con preguntas reales",
        d: "Hacemos 5 preguntas de tu sector a varios asistentes de IA y te enseñamos las respuestas tal cual, para que veas lo que lee tu cliente.",
      },
      {
        t: "Si te citan o te mencionan",
        d: "Te indicamos si citan tu web o mencionan tu marca en esas respuestas, y en qué contexto.",
      },
      {
        t: "A quién recomiendan en tu lugar",
        d: "Las marcas y webs que aparecen en las respuestas cuando tú no estás, y qué tienen que tú no tengas, según lo que podemos comprobar desde fuera.",
      },
      {
        t: "Qué le falta a tu web para ser citable",
        d: "Revisamos lo que depende de ti: si las páginas clave están indexadas, si responden con claridad a las preguntas de tus clientes y si tus datos son coherentes en toda la web.",
      },
      {
        t: "Plan de mejora y propuesta",
        d: "Las 3 acciones con más impacto y una propuesta con plan y presupuesto a medida para aplicarlas, si quieres que lo hagamos nosotros.",
      },
    ],
    howTitle: "Cómo funciona",
    steps: [
      { n: "01", t: "Nos dejas tu web", d: "Rellenas el formulario con tu web y, si quieres, una frase sobre tu negocio y tus clientes." },
      { n: "02", t: "Probamos y analizamos", d: "Hacemos las preguntas a varios asistentes de IA y analizamos las respuestas y tu web. Un especialista comprueba cada hallazgo." },
      { n: "03", t: "Te lo enviamos por correo", d: "En un máximo de 24 horas laborables recibes el informe con el plan y la propuesta." },
      { n: "04", t: "Decides tú", d: "Puedes aplicar las mejoras por tu cuenta o pedirnos que lo hagamos. Sin compromiso." },
    ],
    googleTitle: "¿Y la IA de Google?",
    google: {
      before: "El Modo IA de Google llegó a España el 8 de octubre de 2025 y se apoya en el mismo índice que la búsqueda de siempre. Te explicamos ",
      link: "qué es y cómo puede aparecer tu negocio en sus respuestas",
      mid: " y cómo ",
      link2: "medir el tráfico que llega desde la IA",
      after: ". Esta auditoría se centra en lo que puedes comprobar hoy y en lo que depende de tu web.",
    },
    moreTitle: "Si después quieres que lo trabajemos",
    more: [
      { label: "Servicio de posicionamiento en IA (GEO)", slugKey: "geo-posicionamiento-ia" },
      { label: "Diagnóstico gratuito de SEO, IA y ficha de Google", slugKey: "auditoria-digital" },
      { label: "IA aplicada al marketing", slugKey: "ia-aplicada-al-marketing" },
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      { q: "¿La auditoría de visibilidad en IA es realmente gratuita?", a: "Sí. No tiene coste ni compromiso. Al final del informe incluimos una propuesta por si quieres que apliquemos las mejoras nosotros; aceptarla o no es decisión tuya." },
      { q: "¿Qué asistentes de IA revisáis?", a: "Probamos tus preguntas en varios de los asistentes más usados, como ChatGPT, Gemini, Perplexity y el Modo IA de Google. Los asistentes y sus respuestas cambian con frecuencia, así que el informe refleja lo que vimos el día de la prueba." },
      { q: "¿Cuánto tarda?", a: "La recibes por correo electrónico en un máximo de 24 horas laborables desde tu solicitud. Si la pides en fin de semana, la recibirás como tarde el lunes." },
      { q: "¿Podéis garantizar que aparezca en ChatGPT o en la IA de Google?", a: "No. Nadie puede garantizarlo: las respuestas cambian según la pregunta, el usuario y el momento. Lo que sí hacemos es mostrarte dónde estás hoy, qué depende de tu web y qué acciones tendrían más impacto." },
      { q: "¿Necesitáis acceso a mi web o a mis herramientas?", a: "No para la auditoría gratuita: trabajamos con lo que es público. Con acceso de lectura a Search Console el diagnóstico puede ser más preciso, pero no es necesario." },
      { q: "¿En qué se diferencia del diagnóstico gratuito de la web?", a: "El diagnóstico gratuito revisa SEO, visibilidad en IA y tu ficha de Google en un mismo informe. Esta auditoría se centra solo en la IA: qué responden los asistentes a las preguntas de tus clientes y qué cambiarías primero." },
      { q: "¿Para qué empresas es?", a: "Para empresas, pymes y profesionales que venden o prestan servicios en España y quieren saber si la IA les recomienda: webs corporativas, de servicios y tiendas online." },
    ],
    cta: "Solicitar mi auditoría gratuita",
    schemaName: "Auditoría gratuita de visibilidad en IA",
    schemaType: "Auditoría de visibilidad en IA",
    country: "España",
    offerDesc: "Informe por correo en un máximo de 24 horas laborables",
    inLanguage: "es",
  },

  en: {
    title: "Free AI Visibility Audit for Businesses in Spain",
    description:
      "Find out whether ChatGPT, Gemini, Perplexity and Google's AI cite your website or recommend your competitors. Free report by email within 24 business hours.",
    ogTitle: "Free AI Visibility Audit | Mkt Web 360",
    ogDescription:
      "We ask AI assistants real questions from your sector and show you whether they cite your website, whom they recommend instead and what we would do first.",
    home: "Home",
    crumb: "AI visibility audit",
    h1: "Does AI recommend you when your customers ask?",
    h1Accent: "Find out for free, in 24 hours",
    intro:
      "More and more customers ask ChatGPT, Gemini, Perplexity or Google's AI Mode before they hire. We show you what they answer when the question comes from your sector, whether they cite your website and whom they recommend instead.",
    bullets: [
      "No cost and no obligation",
      "Real questions from your sector, tested on several AI assistants",
      "Reviewed by a specialist before it is sent to you",
    ],
    formTitle: "Request your AI visibility audit",
    formSub:
      "We will send it to your inbox within 24 business hours at most. If you request it at the weekend, you will receive it by Monday at the latest.",
    messageLabel: "What do you do and where are your customers? (optional)",
    placeholder:
      "Tell us in one sentence what you offer and to whom (for example: “dental clinic in Valencia” or “online cosmetics shop”). It helps us choose better questions.",
    submit: "I want my free audit",
    whyTitle: "Why appearing in AI answers matters",
    why: [
      "AI assistants do not show a list of ten links: they answer with a text and cite a few sources. If your website is not one of them, the customer who asked never gets to know you, even if your traditional SEO is good.",
      "What decides whether you appear is not a trick. Google is clear about it: optimising for its AI features is good SEO, with indexed pages, useful content and consistent data. The audit tells you where you stand in each assistant and what we would fix first.",
      "Nobody can guarantee that you will appear in a specific answer: they change with the question, the user and the moment. That is why the audit shows a real snapshot, with examples, and an action plan, not promises of rankings.",
    ],
    receiveTitle: "What you receive in the audit",
    receiveSub: "A clear report, without jargon, that you can use even if you don't work with us.",
    deliverables: [
      { t: "The test with real questions", d: "We ask several AI assistants 5 questions from your sector and show you the answers as they are, so you see what your customer reads." },
      { t: "Whether they cite or mention you", d: "We tell you whether they cite your website or mention your brand in those answers, and in what context." },
      { t: "Whom they recommend instead", d: "The brands and websites that appear in the answers when you do not, and what they have that you don't, as far as we can check from the outside." },
      { t: "What your website lacks to be citable", d: "We review what depends on you: whether your key pages are indexed, whether they answer your customers' questions clearly and whether your details are consistent across the site." },
      { t: "Improvement plan and proposal", d: "The 3 highest-impact actions and a proposal with a plan and a custom quote to carry them out, if you want us to do it." },
    ],
    howTitle: "How it works",
    steps: [
      { n: "01", t: "Leave us your website", d: "Fill in the form with your website and, if you wish, one sentence about your business and your customers." },
      { n: "02", t: "We test and analyse", d: "We put the questions to several AI assistants and analyse the answers and your website. A specialist checks every finding." },
      { n: "03", t: "We email it to you", d: "Within 24 business hours at most, you receive the report with the plan and the proposal." },
      { n: "04", t: "You decide", d: "You can apply the improvements yourself or ask us to do it. No obligation." },
    ],
    googleTitle: "What about Google's AI?",
    google: {
      before: "Google's AI Mode arrived in Spain on 8 October 2025 and relies on the same index as classic search. We explain ",
      link: "what it is and how your business can appear in its answers",
      mid: " and how to ",
      link2: "measure the traffic that comes from AI",
      after: ". This audit focuses on what you can check today and on what depends on your website.",
    },
    moreTitle: "If you then want us to work on it",
    more: [
      { label: "AI positioning service (GEO)", slugKey: "geo-generative-engine-optimization" },
      { label: "Free SEO, AI and Google Business Profile diagnosis", slugKey: "digital-audit" },
      { label: "AI applied to marketing", slugKey: "ai-applied-marketing" },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      { q: "Is the AI visibility audit really free?", a: "Yes. There is no cost and no obligation. At the end of the report we include a proposal in case you want us to apply the improvements; whether to accept it is your decision." },
      { q: "Which AI assistants do you check?", a: "We test your questions on several of the most used assistants, such as ChatGPT, Gemini, Perplexity and Google's AI Mode. Assistants and their answers change often, so the report reflects what we saw on the day of the test." },
      { q: "How long does it take?", a: "You receive it by email within 24 business hours of your request at most. If you request it at the weekend, you will receive it by Monday at the latest." },
      { q: "Can you guarantee that I will appear in ChatGPT or in Google's AI?", a: "No. Nobody can: answers change with the question, the user and the moment. What we do is show you where you stand today, what depends on your website and which actions would have the most impact." },
      { q: "Do you need access to my website or my tools?", a: "Not for the free audit: we work with what is public. Read access to Search Console can make the diagnosis more precise, but it is not required." },
      { q: "How is it different from the free website diagnosis?", a: "The free diagnosis reviews SEO, AI visibility and your Google Business Profile in a single report. This audit focuses on AI only: what assistants answer to your customers' questions and what you would change first." },
      { q: "Which businesses is it for?", a: "For companies, SMEs and professionals that sell products or provide services in Spain and want to know whether AI recommends them: corporate websites, service websites and online stores." },
    ],
    cta: "Request my free audit",
    schemaName: "Free AI visibility audit",
    schemaType: "AI visibility audit",
    country: "Spain",
    offerDesc: "Report by email within a maximum of 24 business hours",
    inLanguage: "en",
  },

  fr: {
    title: "Audit gratuit de visibilité dans l'IA pour les entreprises",
    description:
      "Découvrez si ChatGPT, Gemini, Perplexity et l'IA de Google citent votre site ou recommandent vos concurrents. Rapport gratuit par e-mail sous 24 h ouvrées.",
    ogTitle: "Audit gratuit de visibilité dans l'IA | Mkt Web 360",
    ogDescription:
      "Nous posons de vraies questions de votre secteur à plusieurs assistants d'IA et vous montrons s'ils citent votre site, qui ils recommandent à votre place et ce que nous ferions d'abord.",
    home: "Accueil",
    crumb: "Audit de visibilité dans l'IA",
    h1: "L'IA vous recommande-t-elle quand vos clients posent la question ?",
    h1Accent: "Vérifiez-le gratuitement, en 24 heures",
    intro:
      "De plus en plus de clients interrogent ChatGPT, Gemini, Perplexity ou le Mode IA de Google avant de s'engager. Nous vous montrons ce qu'ils répondent quand la question vient de votre secteur, s'ils citent votre site et qui ils recommandent à votre place.",
    bullets: [
      "Sans frais et sans engagement",
      "De vraies questions de votre secteur, testées sur plusieurs assistants d'IA",
      "Vérifié par un spécialiste avant de vous être envoyé",
    ],
    formTitle: "Demandez votre audit de visibilité dans l'IA",
    formSub:
      "Nous vous l'envoyons par e-mail dans un délai maximal de 24 heures ouvrées. Si vous le demandez le week-end, vous le recevrez au plus tard le lundi.",
    messageLabel: "Que faites-vous et où sont vos clients ? (facultatif)",
    placeholder:
      "Dites-nous en une phrase ce que vous proposez et à qui (par exemple : « clinique dentaire à Valence » ou « boutique en ligne de cosmétiques »). Cela nous aide à mieux choisir les questions.",
    submit: "Je veux mon audit gratuit",
    whyTitle: "Pourquoi apparaître dans les réponses de l'IA compte",
    why: [
      "Les assistants d'IA n'affichent pas une liste de dix liens : ils répondent par un texte et citent quelques sources. Si votre site n'en fait pas partie, le client qui a posé la question ne vous découvre pas, même avec un bon référencement traditionnel.",
      "Ce qui décide si vous apparaissez n'est pas une astuce. Google est clair : optimiser pour ses fonctionnalités d'IA, c'est du bon SEO, avec des pages indexées, un contenu utile et des données cohérentes. L'audit vous dit où vous en êtes dans chaque assistant et ce que nous corrigerions d'abord.",
      "Personne ne peut garantir que vous apparaîtrez dans une réponse précise : elles changent selon la question, l'utilisateur et le moment. C'est pourquoi l'audit montre un instantané réel, avec des exemples, et un plan d'actions, pas des promesses de positions.",
    ],
    receiveTitle: "Ce que vous recevez dans l'audit",
    receiveSub: "Un rapport clair, sans jargon, que vous pouvez utiliser même si vous ne travaillez pas avec nous.",
    deliverables: [
      { t: "Le test avec de vraies questions", d: "Nous posons 5 questions de votre secteur à plusieurs assistants d'IA et vous montrons les réponses telles quelles, pour que vous voyiez ce que lit votre client." },
      { t: "S'ils vous citent ou vous mentionnent", d: "Nous vous indiquons s'ils citent votre site ou mentionnent votre marque dans ces réponses, et dans quel contexte." },
      { t: "Qui ils recommandent à votre place", d: "Les marques et sites qui apparaissent dans les réponses quand vous n'y êtes pas, et ce qu'ils ont que vous n'avez pas, dans la mesure où nous pouvons le vérifier de l'extérieur." },
      { t: "Ce qui manque à votre site pour être citable", d: "Nous examinons ce qui dépend de vous : si vos pages clés sont indexées, si elles répondent clairement aux questions de vos clients et si vos informations sont cohérentes sur tout le site." },
      { t: "Plan d'amélioration et proposition", d: "Les 3 actions les plus efficaces et une proposition avec un plan et un devis sur mesure pour les appliquer, si vous voulez que nous le fassions." },
    ],
    howTitle: "Comment ça marche",
    steps: [
      { n: "01", t: "Vous nous donnez votre site", d: "Vous remplissez le formulaire avec votre site et, si vous le souhaitez, une phrase sur votre activité et vos clients." },
      { n: "02", t: "Nous testons et analysons", d: "Nous posons les questions à plusieurs assistants d'IA et analysons les réponses et votre site. Un spécialiste vérifie chaque constat." },
      { n: "03", t: "Nous vous l'envoyons par e-mail", d: "Dans un délai maximal de 24 heures ouvrées, vous recevez le rapport avec le plan et la proposition." },
      { n: "04", t: "Vous décidez", d: "Vous pouvez appliquer les améliorations vous-même ou nous demander de le faire. Sans engagement." },
    ],
    googleTitle: "Et l'IA de Google ?",
    google: {
      before: "Le Mode IA de Google est arrivé en Espagne le 8 octobre 2025 et s'appuie sur le même index que la recherche classique. Nous expliquons ",
      link: "ce que c'est et comment votre entreprise peut apparaître dans ses réponses",
      mid: " et comment ",
      link2: "mesurer le trafic issu de l'IA",
      after: ". Cet audit se concentre sur ce que vous pouvez vérifier aujourd'hui et sur ce qui dépend de votre site.",
    },
    moreTitle: "Si vous voulez ensuite que nous le travaillions",
    more: [
      { label: "Service de positionnement dans l'IA (GEO)", slugKey: "geo-optimisation-moteurs-generatifs" },
      { label: "Diagnostic gratuit SEO, IA et fiche Google", slugKey: "audit-digital" },
      { label: "IA appliquée au marketing", slugKey: "marketing-intelligence-artificielle" },
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      { q: "L'audit de visibilité dans l'IA est-il vraiment gratuit ?", a: "Oui. Il est sans frais et sans engagement. À la fin du rapport nous incluons une proposition si vous voulez que nous appliquions les améliorations ; l'accepter ou non est votre décision." },
      { q: "Quels assistants d'IA examinez-vous ?", a: "Nous testons vos questions sur plusieurs des assistants les plus utilisés, comme ChatGPT, Gemini, Perplexity et le Mode IA de Google. Les assistants et leurs réponses changent souvent : le rapport reflète ce que nous avons vu le jour du test." },
      { q: "Combien de temps cela prend-il ?", a: "Vous le recevez par e-mail dans un délai maximal de 24 heures ouvrées après votre demande. Si vous le demandez le week-end, vous le recevrez au plus tard le lundi." },
      { q: "Pouvez-vous garantir que j'apparaîtrai dans ChatGPT ou dans l'IA de Google ?", a: "Non. Personne ne le peut : les réponses changent selon la question, l'utilisateur et le moment. Ce que nous faisons, c'est vous montrer où vous en êtes aujourd'hui, ce qui dépend de votre site et quelles actions auraient le plus d'impact." },
      { q: "Avez-vous besoin d'un accès à mon site ou à mes outils ?", a: "Pas pour l'audit gratuit : nous travaillons avec ce qui est public. Un accès en lecture à Search Console peut rendre le diagnostic plus précis, mais il n'est pas nécessaire." },
      { q: "En quoi est-ce différent du diagnostic gratuit du site ?", a: "Le diagnostic gratuit examine le SEO, la visibilité dans l'IA et votre fiche Google dans un seul rapport. Cet audit se concentre uniquement sur l'IA : ce que les assistants répondent aux questions de vos clients et ce que vous changeriez d'abord." },
      { q: "Pour quelles entreprises ?", a: "Pour les entreprises, PME et indépendants qui vendent ou fournissent des services en Espagne et veulent savoir si l'IA les recommande : sites vitrines, sites de services et boutiques en ligne." },
    ],
    cta: "Demander mon audit gratuit",
    schemaName: "Audit gratuit de visibilité dans l'IA",
    schemaType: "Audit de visibilité dans l'IA",
    country: "Espagne",
    offerDesc: "Rapport par e-mail dans un délai maximal de 24 heures ouvrées",
    inLanguage: "fr",
  },
};
