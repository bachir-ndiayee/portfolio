/* ============================================================
   CONTENU DU PORTFOLIO — modifiez uniquement ce fichier
   pour mettre à jour vos services, compétences, projets et parcours.
   Les projets ci-dessous sont des EXEMPLES à remplacer par les vôtres.
   ============================================================ */

const SERVICES = [
  {
    icon: "01",
    title: "Stratégie digitale",
    text: "Audit de votre présence en ligne, feuille de route et choix d'outils alignés sur vos objectifs."
  },
  {
    icon: "02",
    title: "Développement web",
    text: "Sites vitrines, e-commerce et plateformes sur mesure, rapides, sécurisés et adaptés à tous les écrans."
  },
  {
    icon: "03",
    title: "SaaS & applications",
    text: "Conception d'applications web et mobiles et de produits SaaS, du prototype à la mise en production."
  },
  {
    icon: "04",
    title: "Marketing digital",
    text: "Référencement SEO, campagnes en ligne et suivi de performance pour développer votre visibilité."
  },
  {
    icon: "05",
    title: "Communication numérique",
    text: "Administration de vos pages sur les réseaux sociaux, calendrier éditorial et création de contenus."
  },
  {
    icon: "06",
    title: "Intelligence artificielle",
    text: "Intégration d'assistants et automatisations IA pour gagner du temps dans vos processus."
  },
  {
    icon: "07",
    title: "ERP, CRM & logiciels métiers",
    text: "Conception d'ERP, de CRM et de logiciels métiers sur mesure pour organiser et suivre l'activité de votre structure."
  },
  {
    icon: "08",
    title: "Sites immersifs en 3D",
    text: "Sites web immersifs en 3D pour présenter une marque, un produit ou un lieu de façon plus marquante."
  }
];

/* level = pourcentage affiché sous forme de jauge ; tags = compétences sans jauge */
const SKILLS = [
  {
    group: "Web",
    items: [
      { name: "Conception de site web", level: 90 }
    ],
    tags: ["Sites web", "E-commerce", "SaaS", "Applications web & mobile", "ERP & CRM", "Logiciels métiers", "Sites immersifs 3D"]
  },
  {
    group: "Marketing & visibilité",
    items: [
      { name: "Communication digitale", level: 90 },
      { name: "Marketing digital", level: 80 },
      { name: "Outils et audit SEO", level: 80 }
    ],
    tags: ["Google Analytics", "Stratégie de campagne"]
  },
  {
    group: "Contenu & équipe",
    items: [
      { name: "Travail en équipe", level: 90 },
      { name: "Capacités rédactionnelles", level: 80 }
    ],
    tags: ["Gestion de projet agile", "Suivi & évaluation"]
  }
];

/* category : sert aux filtres. thumb : couleurs du visuel de secours.
   image (optionnel) : "img/mon-projet.jpg" pour afficher une vraie capture. */
const PROJECTS = [
  {
    title: "RAPEA — Réseau Africain pour l'Entrepreneuriat Agricole",
    category: "Web",
    description: "Conception du site web du réseau : présentation des programmes d'accompagnement (incubation, mentorat) pour les entrepreneurs agricoles.",
    tags: ["Site web", "Entrepreneuriat agricole"],
    link: "https://rapea.org",
    thumb: ["#1f5a3a", "#0c2a1a"],
    image: "img/projects/rapea.webp"
  },
  {
    title: "ENCVR — École nationale de cybersécurité à vocation régionale",
    category: "Web",
    description: "Site institutionnel de l'école à Dakar : présentation, domaines de formation, actualités, documentation, médiathèque, alumni et partenaires.",
    tags: ["WordPress", "Site institutionnel"],
    link: "https://encvr.sn",
    thumb: ["#0b1f5c", "#050f33"],
    image: "img/projects/encvr.webp"
  },
  {
    title: "École 360 — gestion de la scolarité",
    category: "SaaS & apps",
    description: "Logiciel de gestion d'un groupe scolaire : dossiers des élèves, inscriptions et réinscriptions, parents et tuteurs, vie scolaire, évaluations, finances et personnel.",
    tags: ["Logiciel métier", "Gestion scolaire", "Démo"],
    link: "",
    thumb: ["#0f5a66", "#082f36"],
    image: "img/projects/ecole-360.webp"
  },
  {
    title: "EduServices — boutique et assistance concours",
    category: "SaaS & apps",
    description: "Plateforme de vente de livres, annales et guides à télécharger après paiement, avec demande de création de compte concours, suivi des demandes, QCM chronométrés et alertes concours.",
    tags: ["E-commerce", "Concours", "Plateforme"],
    link: "",
    thumb: ["#0b1d3a", "#f48b1f"],
    image: "img/projects/eduservices.webp"
  },
  {
    title: "Lydel Concept — site immobilier",
    category: "Web",
    description: "Site vitrine d'une agence immobilière et de construction à Dakar : services, annonces de biens et terrains à vendre, avis clients.",
    tags: ["WordPress", "Immobilier"],
    link: "https://lydel-concept.com",
    thumb: ["#1f4e79", "#0b1d33"],
    image: "img/projects/lydel-concept.webp"
  },
  {
    title: "Elite RH — cabinet de recrutement",
    category: "Web",
    description: "Site d'un cabinet de ressources humaines à Dakar : offres d'emploi filtrables par contrat et par secteur, pour les entreprises comme pour les candidats.",
    tags: ["WordPress", "Recrutement"],
    link: "https://www.elite-rh.com",
    thumb: ["#1b8a6b", "#0b3d33"],
    image: "img/projects/elite-rh.webp"
  },
  {
    title: "Refonte du site de l'ENA Sénégal",
    category: "Web",
    description: "Refonte du site officiel de l'École nationale d'Administration : actualités à la une, accès rapide aux concours et aux formations, recherche et contact.",
    tags: ["HTML", "CSS", "Refonte"],
    link: "",
    thumb: ["#ee7431", "#9b3d0f"],
    image: "img/projects/ena-refonte.webp"
  },
  {
    title: "Plateforme de bibliothèque numérique",
    category: "SaaS & apps",
    description: "Cahier des charges et conception d'une plateforme de documentation en ligne.",
    tags: ["Exemple", "UX"],
    link: "",
    thumb: ["#3b7a78", "#17323a"],
    image: ""
  },
  {
    title: "Application de réservation en ligne",
    category: "SaaS & apps",
    description: "Prise de rendez-vous et gestion des réservations pour un prestataire de services.",
    tags: ["Exemple", "Web app"],
    link: "",
    thumb: ["#5a6bd6", "#232a66"],
    image: ""
  },
  {
    title: "Gestion de pages sociales",
    category: "Communication",
    description: "Animation de pages, calendrier éditorial et création de visuels pour une marque.",
    tags: ["Exemple", "Community management"],
    link: "",
    thumb: ["#d6455d", "#2b0f16"],
    image: ""
  }
];

const EXPERIENCE = [
  {
    period: "Depuis 2021",
    role: "CEO — Digital ID",
    where: "Dakar, Sénégal",
    text: "Agence qui accompagne PME, organisations et entrepreneurs : stratégie digitale, sites web, SaaS, applications, marketing et communication numérique."
  },
  {
    period: "Depuis février 2023",
    role: "Web developer",
    where: "École nationale d'administration (ENA), Dakar",
    text: "Développement de logiciels métiers, d'une plateforme de réservations et du site web de l'école, et support informatique pour le concours."
  },
  {
    period: "Novembre 2019 — décembre 2023",
    role: "Chef de projet digital",
    where: "SEN Marketing",
    text: "Webmastering, audit et référencement SEO, analyse de performance des sites, stratégie de marketing digital et e-commerce, suivi et évaluation de projets."
  },
  {
    period: "Avril — novembre 2019",
    role: "Référent digital",
    where: "Simplon AUF Dakar",
    text: "Conception de sites web, bases du développement web, gestion de projet en méthodes agiles et communication digitale."
  }
];

const EDUCATION = [
  { period: "Master 1", title: "Génie logiciel et informatique", where: "Dakar Institute of Technology (DIT), Dakar" },
  { period: "15 juin — 2 juillet 2026", title: "Ingénieur Cyber niveau 1", where: "École nationale de cybersécurité à vocation régionale (ENCVR), Dakar — attestation de formation" },
  { period: "21 — 23 avril 2026", title: "Numérisation de modules de formation avec Rise 360", where: "INSP et ENA, projet PAGOF, Dakar — attestation d'atelier" },
  { period: "13 — 23 avril 2026", title: "Technicien informatique niveau 2", where: "École nationale de cybersécurité à vocation régionale (ENCVR), Dakar — attestation de formation" },
  { period: "Juillet 2020", title: "Fondamentaux du marketing numérique", where: "Google Ateliers Numériques — certificat" },
  { period: "Février 2020", title: "Google Analytics avancé", where: "Analytics Academy — certificat" },
  { period: "2018 — 2019", title: "Licence en gestion de projet", where: "Université Nelson Mandela de Dakar" },
  { period: "2018 — 2019", title: "Licence en études anglophones", where: "Université Cheikh Anta Diop de Dakar" }
];

/* Logos clients : déposez les fichiers dans img/clients/ puis ajoutez une ligne ici.
   dark: true pour un logo conçu sur fond sombre. */
const CLIENTS = [
  { name: "Lydel Concept", logo: "img/clients/lydel-concept.webp" },
  { name: "SENOVEC", logo: "img/clients/senovec.webp" },
  { name: "221 Décryptage", logo: "img/clients/221-decryptage.webp", dark: true },
  { name: "Mina Délices", logo: "img/clients/mina-delices.webp" },
  { name: "Touré Tienda", logo: "img/clients/toure-tienda.webp" },
  { name: "Elite RH", logo: "img/clients/elite-rh.webp" }
];
