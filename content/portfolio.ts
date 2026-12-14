import { mathProgram, type MathChapter } from "./math-program";

export type Link = { label: string; url: string };

type Detail = { title: string; text: string };
type Photo = { src: string; alt: string; caption: string; width: number; height: number };

type Entry = {
  id: string;
  title: string;
  description: string;
  details?: Detail[];
  photos?: Photo[];
  links?: Link[];
};

type Project = Entry & {
  technologies: string[];
  code?: string;
  demo?: string;
};

type Certification = { id: string; title: string };

type Experience = {
  organization: string;
  team?: string;
  period?: string;
  kind: string;
  missions: string[];
  planned?: boolean;
};

type Portfolio = {
  profile: {
    name: string;
    description: string;
    avatar: { alt: string };
    interests: string[];
    links: Link[];
    linkedin?: string;
    cv?: string;
  };
  experiences: Experience[];
  personalProjects: Project[];
  revisionSites: string[];
  trainingProjects: Project[];
  certifications: Certification[];
  maths: { topics: MathChapter[] };
};

export const portfolio: Portfolio = {
  profile: {
    name: "Julien Volmerange",
    description: "BTS SIO option SLAM, puis deuxième année de Bachelor informatique. Mon objectif est de travailler dans le quant trading.",
    avatar: { alt: "Avatar 3D de Julien Volmerange, vêtu d’une chemise claire et d’un pantalon bleu" },
    interests: ["Musique"],
    links: [{ label: "GitHub", url: "https://github.com/Aposstroff" }],
  },

  experiences: [
    { organization: "GeoSat",
    team: "Pôle IT",
    period: "Avril - juin 2026",
    kind: "Stage",
    missions: [
      "Nettoyage de buckets AWS S3 pour libérer de l’espace et limiter les coûts lors de l’export des données",
      "Mise en place de script Python pour l'analyse de données",
      "Création d'une interface web pour visualiser les résultats",
      "Optimisation des algorithmes de traitement de données",
      "Mise en place de script SQL pour l'automatisation de scripts de traitement de données"
     ] },
    { organization: "BNPPF", team: "Service IT", period: "Janvier – février 2027", kind: "Stage", planned: true, missions: [
      "Développement d’agents IA : conception de solutions adaptées aux besoins métiers",
      "Industrialisation : automatisation, tests et optimisation du code",
      "Projets Data & IA : méthodologie Agile, accompagnement métier et cybersécurité",
    ] },
  ],

  // Duplique un bloc et change son id pour ajouter une fiche.
  personalProjects: [
    {
      id: "truffle-ia",
      title: "Truffle IA",
      description: "Une pipeline de données de marché et un premier modèle MLP, dans une architecture IA en construction.",
      technologies: ["Python", "Machine learning"],
      details: [
        { title: "La pipeline", text: "La pipeline de données est l’une des réalisations centrales de Truffle IA. Elle prépare les séries de marché pour les étapes de modélisation." },
        { title: "Le premier réseau", text: "J’ai créé l’architecture d’un MLP, premier modèle existant du projet. Il apparaît en surbrillance dans la visualisation." },
        { title: "Vérification technique", text: "Un essai sur données synthétiques a vérifié l’entraînement du MLP, sa sauvegarde et son rechargement. Ce test valide le fonctionnement technique de ce parcours, sans établir de performance prédictive sur des données de marché réelles." },
        { title: "L’architecture visée", text: "Le schéma 3D montre le MLP existant au sein d’une architecture cible à six branches, suivies de dix-huit probabilités et d’un méta-MLP. Les autres branches et l’assemblage final ne sont pas présentés comme déjà réalisés. La propagation est une animation explicative, pas une prédiction." },
      ],
    },
    {
      id: "truffle-app",
      title: "Truffle App",
      description: "Une interface de consultation des cryptomonnaies qui réunit vue d’ensemble du marché, graphiques et espaces dédiés aux analyses. Les cours et signaux affichés dans cette démonstration sont fictifs.",
      technologies: ["React", "FastAPI", "Python"],
      photos: [
        { src: "/images/truffle-tableau-de-bord.png", width: 1884, height: 955, alt: "Tableau de bord Truffle avec courbe du Bitcoin, répartition des signaux et carte de chaleur du marché", caption: "Tableau de bord · Cours, signaux et variations fictifs" },
        { src: "/images/truffle-marche.png", width: 1917, height: 951, alt: "Page Marché de Truffle avec recherche d’actif, liste de cryptomonnaies et panneau de synthèse", caption: "Marché · Recherche et vue synthétique sur données fictives" },
        { src: "/images/truffle-bitcoin.png", width: 1912, height: 953, alt: "Fiche Bitcoin de Truffle avec graphique en chandeliers, choix de période et histogramme des volumes", caption: "Fiche Bitcoin · Chandeliers et volumes de démonstration" },
      ],
      details: [
        { title: "Le projet",
          text: "Truffle App est la partie visuelle de mon projet Truffle. Elle organise des informations sur les cryptomonnaies dans une interface unique : aperçu général, consultation du marché et fiche détaillée d’un actif. L’objectif est de rendre les données et les analyses faciles à parcourir, sans passer d’ordres ni effectuer de transactions depuis cette interface." },
        { title: "Tableau de bord",
          text: "La page d’accueil regroupe une courbe d’évolution du Bitcoin, une répartition des signaux IA, une carte de chaleur des variations et un tableau des dernières prédictions. Cette disposition permet de repérer rapidement les éléments importants avant d’ouvrir une vue plus détaillée. Les valeurs visibles sur la capture servent à illustrer l’interface." },
        { title: "Explorer le marché",
          text: "La vue Marché présente une recherche d’actif et un tableau de cryptomonnaies avec leur prix et leur variation sur 24 heures. Un panneau latéral rassemble des indicateurs de contexte, comme le sentiment du marché, la capitalisation, le volume et la dominance. Un accès depuis chaque ligne mène à la fiche de l’actif correspondant." },
        { title: "Lire la fiche d'une cryptomonnaie",
          text: "La fiche permet de consulter les détails d’une cryptomonnaie, en affichant les cours sous forme de chandeliers et les volumes dans un graphique séparé. La barre d’outils permet de choisir une unité de temps, le nombre de bougies et l’affichage du graphique. Cette vue prépare aussi l’accès aux indicateurs et à une analyse IA dédiée, sans présenter les cours de démonstration comme des données en temps réel." },
        { title: "Construction de l’application",
          text: "L’interface est construite avec React et répartie en vues pour garder une navigation simple. FastAPI fournit les routes utilisées par l’application. Ce découpage permet de faire évoluer séparément l’affichage, la gestion des données de marché et les fonctionnalités liées à l’analyse." },
        { title: "État de la démonstration",
          text: "Ces captures documentent le rendu et le parcours de consultation. Les prix, variations, signaux et prédictions affichés sont fictifs ; ils ne constituent ni des résultats de modèle validés ni des conseils d’investissement. À terme, je souhaite remplacer les prix fictifs par des prix récupérés via l’API Binance." },
      ],
    },
  ],

  trainingProjects: [
    {
      id: "triplec",
      title: "TripleC",
      description: "Un site de présentation et une carte interactive pour préparer un trajet et trouver une pause café à proximité.",
      technologies: ["Next.js", "TypeScript", "OSRM"],
      code: "https://github.com/Aposstroff/TripleC",
      photos: [
        { src: "/images/triplec-accueil.png", width: 1899, height: 953, alt: "Page d’accueil de TripleC avec le message Les idées prennent vie ensemble et une illustration de la collaboration", caption: "Accueil · Présentation de l’idée et de l’approche TripleC" },
        { src: "/images/triplec-carte.png", width: 1915, height: 949, alt: "Interface TripleC avec formulaire de départ, destination et distance maximale à gauche, carte de Bordeaux à droite", caption: "Carte · Préparer un trajet et chercher une pause café" },
      ],
      details: [
        { title: "Conception du projet",
          text: "J’ai imaginé TripleC autour d’un trajet et d’une pause café, puis construit son fonctionnement en m’appuyant sur des API. La page d’accueil présente l’idée et donne accès à l’application." },
        { title: "Une interface de recherche sur carte",
          text: "La vue principale juxtapose un formulaire et une carte de Bordeaux. On peut y indiquer un point de départ, une destination et une distance maximale pour rechercher une pause sur le trajet. La capture montre l’interface avant qu’une recherche soit lancée." },
        { title: "Calcul de l’itinéraire",
          text: "La recherche d’itinéraire fonctionne : le formulaire transforme le départ et la destination en coordonnées, OSRM calcule le trajet et la carte affiche son tracé." },
        { title: "Recherche de cafés",
          text: "La recherche transmet le rayon choisi à Overpass et affiche les cafés trouvés près du trajet. Des repères sur la carte permettent de consulter leurs noms." },
      ],
    },
    {
      id: "korok-swap",
      title: "Korok-Swap",
      description: "Un espace inspiré de Zelda pour explorer une encyclopédie d’objets et partager les créations de joueurs par QR code.",
      technologies: ["React", "Express", "MySQL"],
      photos: [
        { src: "/images/korok-swap-accueil.png", width: 1899, height: 951, alt: "Accueil sombre de Korok Swap avec le titre central, un motif circulaire et un bouton vers l’encyclopédie", caption: "Accueil · Une porte d’entrée vers l’encyclopédie" },
        { src: "/images/korok-swap-encyclopedie.png", width: 1898, height: 952, alt: "Encyclopédie Korok Swap avec choix BOTW ou TOTK, catégories, recherche et grille d’éléments illustrés", caption: "Encyclopédie · Recherche, catégories et sélection du jeu" },
        { src: "/images/korok-swap-creation.png", width: 1900, height: 949, alt: "Formulaire Korok Swap pour ajouter une image de QR code, un titre, un pseudo et une description, avec aperçu", caption: "Créations · Formulaire de partage et aperçu avant publication" },
      ],
      details: [
        { title: "Un univers à parcourir",
          text: "Korok-Swap rassemble plusieurs parcours dans une interface inspirée de l’univers de Zelda. L’accueil présente le projet et donne accès à l’encyclopédie. La navigation relie aussi les espaces consacrés aux créations et aux informations du site." },
        { title: "Explorer l’encyclopédie",
          text: "Le catalogue présenté dans la capture propose de choisir entre Breath of the Wild et Tears of the Kingdom, puis de parcourir des catégories comme les créatures, l’équipement, les matériaux, les monstres et les trésors. Une recherche et une grille d’images aident à retrouver un élément." },
        { title: "Publier une création",
          text: "J’ai personnellement développé le système de création. L’espace de partage permet d’ajouter l’image d’un QR code Autobuild, un titre, un pseudonyme et, si besoin, une description. Un aperçu montre la présentation de la création avant l’envoi." },
        { title: "De l’envoi à la galerie",
          text: "L’API Express reçoit le fichier et conserve son chemin et les informations associées dans MySQL. La galerie recharge ces données pour afficher les créations." },
      ],
    },
  ],

  revisionSites: ["Carnet de maths", "Fiches juridiques"],

  certifications: [
    { id: "python", title: "Python" },
    { id: "tensorflow", title: "TensorFlow" },
  ],

  maths: {
    topics: mathProgram,
  },
};
