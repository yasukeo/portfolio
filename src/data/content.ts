export const site = {
  name: "Yasser Etebbai",
  title: "Yasser Etebbai — IA, Data & Développement web",
  description:
    "Élève ingénieur en IA & Data Science à Rabat. Des systèmes intelligents aux produits web, je transforme les idées en applications concrètes. À la recherche d’un stage PFE pré-embauche.",
  url: "https://portfolio-pi-gules-33.vercel.app",
  email: "yasser.etebbai@gmail.com",
  github: "https://github.com/yasukeo",
  linkedin: "https://www.linkedin.com/in/yasser-etebbai-ab223b3b2/",
};

export type Visual =
  | "prpl"
  | "equerre"
  | "onishi"
  | "fitspace"
  | "brain"
  | "agent"
  | "art"
  | "batch"
  | "satellite"
  | "chart";
export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: "Web & produit" | "IA & Data";
  visual: Visual;
  description: string;
  problem: string;
  solution: string;
  features: string[];
  tags: string[];
  results: { value: string; label: string }[];
  links: { live?: string; repo?: string };
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: "prpl",
    title: "PRPL",
    subtitle: "Du premier clic à la livraison.",
    category: "Web & produit",
    visual: "prpl",
    featured: true,
    description:
      "Une boutique e-commerce pensée pour le marché marocain, avec un back-office qui tient dans la poche.",
    problem:
      "Permettre à une marque de bandes blanchissantes de vendre en ligne au Maroc et de gérer ses commandes depuis un téléphone.",
    solution:
      "Un storefront mobile-first, un panier multi-packs et une livraison calculée par ville, accompagnés d’un back-office PWA avec notifications push.",
    features: [
      "Boutique responsive sur une seule page",
      "Panier multi-packs et paiement à la livraison",
      "Frais de livraison par ville",
      "Gestion des commandes et du catalogue",
      "Back-office installable sur mobile avec notifications push",
    ],
    tags: ["Next.js", "React", "Supabase", "PWA"],
    results: [
      { value: "En ligne", label: "Boutique en production" },
      { value: "Mobile-first", label: "Boutique et administration" },
    ],
    links: { live: "https://prplstrips.com" },
  },
  {
    slug: "equerre",
    title: "Équerre",
    subtitle: "Un espace pour mieux apprendre.",
    category: "Web & produit",
    visual: "equerre",
    featured: true,
    description:
      "L’espace de travail d’un professeur de mathématiques : cours, devoirs, réservations et suivi des élèves.",
    problem:
      "Réunir les outils dispersés du soutien scolaire : documents, messages, planning, corrections et suivi des paiements.",
    solution:
      "Une plateforme avec des espaces professeur, élève et parent, une messagerie en temps réel et un site public avec blog. Une interface en français, conçue pour accueillir l’arabe.",
    features: [
      "Leçons, exercices, devoirs et corrections",
      "Planning, sessions et réservations",
      "Messagerie avec Supabase Realtime",
      "Suivi des paiements et vue parent en lecture seule",
      "Blog public et préparation à l’internationalisation",
      "Tests Vitest et Playwright",
    ],
    tags: ["Next.js", "Supabase", "Realtime", "Playwright"],
    results: [
      { value: "3 espaces", label: "Professeur, élève, parent" },
      { value: "Temps réel", label: "Messagerie et échanges" },
    ],
    links: {
      live: "https://equerre.vercel.app",
      repo: "https://github.com/yasukeo/equerre",
    },
  },
  {
    slug: "onishi",
    title: "Onishi",
    subtitle: "L’expérience japonaise, en ligne.",
    category: "Web & produit",
    visual: "onishi",
    featured: true,
    description:
      "Un restaurant japonais à Témara, une carte en ligne et des commandes suivies en temps réel.",
    problem:
      "Offrir une présence web cohérente à un restaurant et connecter les commandes des clients à l’équipe en cuisine.",
    solution:
      "Un site vitrine avec carte, commande en ligne, suivi en temps réel et back-office de gestion.",
    features: [
      "Site vitrine et carte du restaurant",
      "Parcours de commande en ligne",
      "Suivi des commandes en temps réel",
      "Back-office pour l’équipe du restaurant",
      "Interface adaptée aux mobiles",
    ],
    tags: ["Next.js", "Supabase", "Tailwind CSS"],
    results: [
      { value: "Témara", label: "Restaurant japonais" },
      { value: "Temps réel", label: "Suivi des commandes" },
    ],
    links: { repo: "https://github.com/yasukeo/onishi" },
  },
  {
    slug: "fitspace",
    title: "Fit Space",
    subtitle: "Une identité qui se met en mouvement.",
    category: "Web & produit",
    visual: "fitspace",
    featured: true,
    description:
      "Un site de coaching sportif qui prolonge l’identité du lieu avec des animations au scroll.",
    problem:
      "Transposer l’identité existante d’une salle de coaching dans une expérience web vivante et lisible.",
    solution:
      "Un site vitrine sur Next.js, avec GSAP pour les séquences au scroll et Motion pour les interactions.",
    features: [
      "Direction artistique fidèle à la marque",
      "Présentation du coaching et du lieu",
      "Animations de scroll avec GSAP",
      "Micro-interactions avec Motion",
      "Composants accessibles avec Radix UI",
    ],
    tags: ["Next.js", "GSAP", "Motion", "Radix UI"],
    results: [
      { value: "Sur mesure", label: "Identité de la marque" },
      { value: "Motion", label: "Expérience au scroll" },
    ],
    links: { repo: "https://github.com/yasukeo/FitSpace" },
  },
  {
    slug: "brain-tumor-detection",
    title: "Vision & IRM",
    subtitle: "Rendre les prédictions lisibles.",
    category: "IA & Data",
    visual: "brain",
    featured: true,
    description:
      "Classification de tumeurs cérébrales par transfer learning, avec visualisation des zones importantes pour le modèle.",
    problem:
      "Étudier la classification d’images IRM tout en rendant les prédictions du modèle interprétables.",
    solution:
      "Un pipeline expérimental en quatre classes, basé sur EfficientNet-B0 et accompagné de cartes Grad-CAM. Projet académique, sans usage clinique.",
    features: [
      "Jeu de données de 8 800 images IRM",
      "Classification en quatre classes",
      "Transfer learning avec EfficientNet-B0",
      "Évaluation des performances",
      "Interprétabilité avec Grad-CAM",
    ],
    tags: ["Python", "PyTorch", "EfficientNet", "Grad-CAM"],
    results: [
      { value: "94,19 %", label: "Précision mesurée sur le projet" },
      { value: "8 800", label: "Images du jeu de données" },
    ],
    links: {},
  },
  {
    slug: "pfe-coach",
    title: "PFE Coach",
    subtitle: "Plusieurs agents, un même cap.",
    category: "IA & Data",
    visual: "agent",
    featured: true,
    description:
      "Un assistant multi-agent pour accompagner les étudiants dans leur projet de fin d’études.",
    problem:
      "Aider les étudiants à avancer entre recherche, organisation et choix techniques pendant leur PFE.",
    solution:
      "Un chatbot Python et LangChain qui orchestre plusieurs agents spécialisés, chacun avec un rôle précis dans l’accompagnement du projet.",
    features: [
      "Interface conversationnelle",
      "Orchestration de plusieurs agents spécialisés",
      "Accompagnement des étapes du PFE",
      "Conception modulaire avec LangChain",
    ],
    tags: ["Python", "LangChain", "Multi-agent", "LLM"],
    results: [
      { value: "Multi-agent", label: "Des rôles spécialisés" },
      { value: "PFE", label: "Accompagnement des étudiants" },
    ],
    links: {},
  },
  {
    slug: "spring-batch",
    title: "Distributed Batch",
    subtitle: "Distribuer le travail, comparer les approches.",
    category: "IA & Data",
    visual: "batch",
    description:
      "Un POC de traitement distribué réalisé chez Atos, avec un benchmark de trois stratégies d’orchestration.",
    problem:
      "Évaluer comment distribuer des traitements massifs sur plusieurs nœuds et choisir une orchestration adaptée.",
    solution:
      "Un POC Spring Batch Remote Partitioning comparant REST, Apache Kafka et Camunda BPM sur la performance, la scalabilité et le monitoring.",
    features: [
      "Architecture master / workers",
      "Remote Partitioning avec Spring Batch",
      "Orchestration REST, Kafka et Camunda",
      "Benchmark et recommandations documentées",
    ],
    tags: ["Java", "Spring Batch", "Kafka", "Camunda"],
    results: [
      { value: "3", label: "Orchestrations comparées" },
      { value: "Atos", label: "Stage ingénieur · 2025" },
    ],
    links: {
      repo: "https://github.com/yasukeo/spring-batch-kafka-partitioning",
    },
  },
  {
    slug: "elwarcha",
    title: "Elwarcha",
    subtitle: "Une galerie pour l’artisanat marocain.",
    category: "Web & produit",
    visual: "art",
    description:
      "Une marketplace d’œuvres d’art avec galerie filtrable, panier et administration du catalogue.",
    problem:
      "Donner aux artistes une galerie en ligne adaptée à la présentation et à la vente de leurs œuvres.",
    solution:
      "Une boutique avec filtres par style, technique et artiste, gestion des commandes et un espace administrateur authentifié.",
    features: [
      "Galerie filtrable et panier",
      "Gestion des artistes et des œuvres",
      "Authentification JWT",
      "Images Cloudinary",
      "Tests Vitest et Playwright",
    ],
    tags: ["Next.js", "Prisma", "PostgreSQL", "Cloudinary"],
    results: [{ value: "Full-stack", label: "Galerie et administration" }],
    links: { repo: "https://github.com/yasukeo/atelier" },
  },
  {
    slug: "ateliermath",
    title: "AtelierMath",
    subtitle: "Simplifier le quotidien d’un professeur.",
    category: "Web & produit",
    visual: "equerre",
    description:
      "Une plateforme de soutien scolaire avec dashboard professeur, espace élève et réservation de cours.",
    problem:
      "Remplacer la gestion manuelle des élèves, devoirs et créneaux par un espace cohérent.",
    solution:
      "Une application avec cours Markdown, devoirs, corrections, calendrier et emails de rappel. Les données sont protégées avec les politiques RLS de Supabase.",
    features: [
      "Gestion des élèves et niveaux",
      "Leçons Markdown et devoirs corrigés",
      "Calendrier et réservations",
      "Emails et rappels automatiques",
      "Espaces professeur et élève avec RLS",
    ],
    tags: ["Next.js", "Supabase", "Resend", "PostgreSQL"],
    results: [{ value: "27", label: "Routes applicatives" }],
    links: { repo: "https://github.com/yasukeo/AtelierMath" },
  },
  {
    slug: "marrakech-safi",
    title: "Territoires & Data",
    subtitle: "Lire le territoire depuis l’espace.",
    category: "IA & Data",
    visual: "satellite",
    description:
      "Analyse spatio-temporelle de la région Marrakech-Safi à partir d’images satellites Sentinel-2.",
    problem:
      "Explorer les structures du territoire et leurs évolutions grâce aux données d’observation de la Terre.",
    solution:
      "Segmentation avec K-Means et classification hiérarchique de Ward, puis modélisation prédictive avec XGBoost.",
    features: [
      "Préparation des images Sentinel-2",
      "Clustering K-Means et CAH de Ward",
      "Analyse spatio-temporelle",
      "Modélisation XGBoost",
    ],
    tags: ["Python", "Sentinel-2", "K-Means", "XGBoost"],
    results: [{ value: "Sentinel-2", label: "Données d’observation" }],
    links: {},
  },
  {
    slug: "treasury-dashboard",
    title: "Trésor en perspective",
    subtitle: "Des données aux décisions.",
    category: "IA & Data",
    visual: "chart",
    description:
      "Un tableau de bord Power BI sur les données financières d’un compte spécial du Trésor marocain.",
    problem:
      "Structurer des données financières et faciliter leur exploration à travers des indicateurs lisibles.",
    solution:
      "Un tableau de bord décisionnel Power BI pour synthétiser les données et explorer les indicateurs financiers.",
    features: [
      "Préparation des données",
      "Indicateurs et visualisations",
      "Exploration interactive",
    ],
    tags: ["Power BI", "Data", "Business Intelligence"],
    results: [{ value: "Power BI", label: "Tableau de bord interactif" }],
    links: {},
  },
  {
    slug: "breast-cancer-classification",
    title: "ML & Classification",
    subtitle: "Comparer pour mieux comprendre.",
    category: "IA & Data",
    visual: "chart",
    description:
      "Étude comparative de modèles supervisés sur des données médicales, dans le cadre d’un PFA à l’EMSI.",
    problem:
      "Étudier le comportement de différents algorithmes de classification sur un même jeu de données.",
    solution:
      "Entraînement et comparaison de modèles Scikit-learn, avec rapport et soutenance. Un projet académique sans usage clinique.",
    features: [
      "Préparation des données",
      "Entraînement de modèles supervisés",
      "Comparaison des performances",
      "Rapport et soutenance du PFA",
    ],
    tags: ["Python", "Scikit-learn", "Machine Learning"],
    results: [{ value: "PFA", label: "Projet académique · EMSI" }],
    links: {},
  },
];

export const skillGroups = [
  {
    title: "Intelligence artificielle",
    caption: "Des données aux systèmes intelligents.",
    icon: "brain",
    skills: [
      "Python",
      "PyTorch",
      "Scikit-learn",
      "LangChain",
      "LangGraph",
      "RAG",
      "Ollama",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "Produits web",
    caption: "Des interfaces aux applications complètes.",
    icon: "code",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Prisma",
      "Spring Boot",
    ],
  },
  {
    title: "Data engineering",
    caption: "Collecter, transformer, distribuer.",
    icon: "database",
    skills: [
      "Apache Spark",
      "PySpark",
      "Hadoop",
      "Kafka",
      "Spring Batch",
      "SQL",
      "Power BI",
      "Talend",
    ],
  },
  {
    title: "Livraison & qualité",
    caption: "Du code jusqu’en production.",
    icon: "layers",
    skills: [
      "Docker",
      "Kubernetes",
      "Git",
      "Linux",
      "Vercel",
      "Playwright",
      "Vitest",
      "pytest",
    ],
  },
];

export const certifications = [
  {
    title: "Python for Data Science, AI & Development",
    issuer: "IBM",
    year: "2025",
    id: "WNTSU9DLZGSP",
  },
  { title: "React Basics", issuer: "Meta", year: "2025", id: "U1YXWSLYV8R5" },
  { title: "React Native", issuer: "Meta", year: "2025", id: "47H9MR3NWGHV" },
  {
    title: "Software Design and Project Management",
    issuer: "HKUST",
    year: "2025",
    id: "T8VZ1YPITJXB",
  },
  {
    title: "La recherche documentaire",
    issuer: "École Polytechnique",
    year: "2025",
    id: "YSMC948ZUMZM",
  },
  {
    title: "Interactivity with JavaScript",
    issuer: "University of Michigan",
    year: "2024",
    id: "L93ZQJZ37RHN",
  },
  {
    title: "The Unix Workbench",
    issuer: "Johns Hopkins University",
    year: "2024",
    id: "P5QM49KUX0YL",
  },
  {
    title: "Introduction à la programmation orientée objet (C++)",
    issuer: "EPFL",
    year: "2024",
    id: "6Y92C9SXWEXG",
  },
];
