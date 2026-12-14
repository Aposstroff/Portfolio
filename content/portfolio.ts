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

type Certification = Entry & {
  status: "Prévue" | "En préparation" | "Obtenue";
  name?: string;
  issuer?: string;
  date?: string;
  url?: string;
};

type MathTopic = Entry & { level?: string };

type Portfolio = {
  profile: {
    name: string;
    description: string;
    avatar: { alt: string };
    interests: string[];
    links: Link[];
  };
  personalProjects: Project[];
  revisionSites: string[];
  trainingProjects: Project[];
  certifications: Certification[];
  maths: { level: string; topics: MathTopic[] };
};

const carnet = {
  label: "Consulter le Carnet de maths",
  url: "https://aposstroff.github.io/Math-revisions/",
};

export const portfolio: Portfolio = {
  profile: {
    name: "Julien Volmerange",
    description: "Je suis en BTS SIO, option SLAM. Je développe des applications web et j’explore Python à travers Truffle, mon projet autour des données de marché.",
    avatar: { alt: "Avatar dessiné de Julien Volmerange, avec un bonnet à pompon des Girondins, les mains dans les poches" },
    interests: ["Sport", "Voyages", "Girondins de Bordeaux", "Pixel art"],
    links: [{ label: "GitHub", url: "https://github.com/Aposstroff" }],
  },

  // Duplique un bloc et change son id pour ajouter une fiche.
  personalProjects: [
    {
      id: "truffle-ia",
      title: "Truffle",
      description: "Prototype d’entraînement de modèles sur des séries de marché.",
      technologies: ["Python", "Machine learning"],
      photos: [
        { src: "/images/atelier-ia.png", width: 320, height: 184, alt: "Un moniteur affichant un réseau de neurones, à côté d’un petit serveur", caption: "L’atelier des modèles · Illustration en pixel art" },
        { src: "/images/truffle-ia.png", width: 224, height: 104, alt: "Illustration du projet Truffle IA en pixel art", caption: "Visuel du projet Truffle IA" },
      ],
      details: [
        { title: "Préparation des séries", text: "La chaîne dérive des variables à partir de séries de prix et de volumes. Elle organise des exemples dans trois classes et réutilise la même chaîne d’entraînement pour les modèles spécialisés." },
        { title: "Validation du fonctionnement", text: "Un essai sur données synthétiques a vérifié l’entraînement, la sauvegarde et le rechargement d’un modèle sur CPU. Les performances prédictives restent à évaluer sur une période de test indépendante." },
      ],
    },
    {
      id: "truffle-app",
      title: "Truffle App",
      description: "Application de suivi des marchés avec portefeuille de démonstration.",
      technologies: ["React", "FastAPI", "Python"],
      photos: [
        { src: "/images/bureau-truffle.png", width: 320, height: 184, alt: "Un bureau éclairé, avec un graphique de marché sur le moniteur", caption: "Le bureau des marchés · Illustration en pixel art" },
        { src: "/images/truffle.png", width: 224, height: 104, alt: "Illustration du projet Truffle App en pixel art", caption: "Visuel du projet Truffle App" },
      ],
      details: [
        { title: "Parcours de démonstration", text: "La recherche d’actifs, les favoris, le portefeuille et l’historique sont répartis en plusieurs vues. Les cours et montants sont fictifs." },
        { title: "Interface et API", text: "Les vues ont été réunies dans une application React. FastAPI expose les routes utilisées par les formulaires. Les favoris sont enregistrés dans le navigateur, où ils restent après rechargement." },
      ],
    },
  ],

  trainingProjects: [
    {
      id: "triplec",
      title: "TripleC",
      description: "Carte d’itinéraires routiers avec recherche de cafés à proximité.",
      technologies: ["Next.js", "TypeScript", "OSRM"],
      code: "https://github.com/Aposstroff/TripleC",
      details: [
        { title: "Calcul de l’itinéraire", text: "Un formulaire transforme le départ et la destination en coordonnées. OSRM calcule le trajet et la carte affiche son tracé." },
        { title: "Recherche de cafés", text: "La recherche transmet le rayon choisi à Overpass. Quand des cafés sont renvoyés, des repères sur la carte permettent d’afficher leurs noms." },
      ],
    },
    {
      id: "korok-swap",
      title: "Korok-Swap",
      description: "Une galerie pour publier et découvrir des créations de joueurs via des QR codes.",
      technologies: ["React", "Express", "MySQL"],
      details: [
        { title: "Publier une création", text: "Le formulaire associe un titre, un pseudonyme et une description facultative à l’image d’un QR code. La prévisualisation se met à jour au fil de la saisie." },
        { title: "De l’envoi à la galerie", text: "L’API Express reçoit le fichier et conserve son chemin et les informations associées dans MySQL. La galerie recharge ces données pour afficher les créations." },
      ],
    },
  ],

  revisionSites: ["Carnet de maths", "Fiches juridiques"],

  certifications: [
    {
      id: "python",
      title: "Python",
      description: "Revoir les fondamentaux et s’entraîner à résoudre des problèmes en Python.",
      status: "Prévue",
      details: [
        { title: "Axes de préparation", text: "Conditions et boucles, fonctions, collections, lecture de fichiers et gestion des exceptions." },
        { title: "Exercice d’entraînement", text: "Écrire un script qui lit un fichier de données, filtre des lignes selon un critère et affiche un résumé, en gérant les erreurs de saisie." },
      ],
    },
    {
      id: "tensorflow",
      title: "TensorFlow",
      description: "Travailler la préparation des données et l’entraînement de modèles.",
      status: "Prévue",
      details: [
        { title: "Axes de préparation", text: "Manipulation des tenseurs, séparation des jeux de données, construction d’un modèle avec Keras et lecture de ses métriques." },
        { title: "Exercice d’entraînement", text: "Entraîner un petit classifieur, suivre la différence entre les résultats d’entraînement et de validation, puis vérifier le résultat sur un jeu de test." },
      ],
    },
  ],

  maths: {
    level: "",
    topics: [
      {
        id: "equations",
        title: "Équations",
        description: "Équations du premier degré",
        details: [
          { title: "Méthode", text: "Isoler l’inconnue en ajoutant ou soustrayant la même quantité aux deux membres, puis en divisant par son coefficient s’il est non nul." },
          { title: "Exemple", text: "Dans 3x + 5 = 14, on soustrait 5 pour obtenir 3x = 9, puis on divise par 3. La solution est x = 3." },
        ],
        links: [{ ...carnet, url: `${carnet.url}#/chapitre/equations` }],
      },
      {
        id: "inequations",
        title: "Inéquations",
        description: "Résolution et intervalles",
        details: [
          { title: "Méthode", text: "On peut ajouter ou soustraire la même quantité des deux côtés. Une multiplication ou une division par un nombre négatif inverse le sens de l’inégalité." },
          { title: "Exemple", text: "Dans −2x + 1 > 5, on obtient −2x > 4, puis x < −2 en divisant par −2. Les solutions forment l’intervalle ]−∞, −2[." },
        ],
        links: [{ ...carnet, url: `${carnet.url}#/chapitre/inequations` }],
      },
      {
        id: "second-degre",
        title: "Second degré",
        description: "Polynômes et racines",
        details: [
          { title: "Méthode", text: "Pour ax² + bx + c = 0 avec a non nul, calculer Δ = b² − 4ac. L’équation a deux racines réelles distinctes si Δ > 0, une racine double si Δ = 0 et aucune racine réelle si Δ < 0." },
          { title: "Exemple", text: "Pour x² − 5x + 6 = 0, Δ vaut 1. Les racines (5 − 1) / 2 et (5 + 1) / 2 valent 2 et 3." },
        ],
        links: [{ ...carnet, url: `${carnet.url}#/chapitre/trinome` }],
      },
    ],
  },
};
