export type MathChapter = {
  id: string;
  title: string;
  description: string;
  group: "Bases" | "Première" | "Terminale";
};

export const mathProgram: MathChapter[] = [
  {
    id: "calcul-numerique-litteral",
    title: "Calcul numérique et littéral",
    group: "Bases",
    description: "Fractions, puissances, racines, développement, factorisation et identités remarquables.",
  },
  {
    id: "equations-inequations",
    title: "Équations et inéquations",
    group: "Bases",
    description: "Résoudre une équation, étudier un signe, utiliser les tableaux de signes et les intervalles.",
  },
  {
    id: "fonctions-fondamentaux",
    title: "Fonctions : fondamentaux",
    group: "Bases",
    description: "Images, antécédents, domaine de définition, lecture graphique et variations.",
  },
  {
    id: "second-degre",
    title: "Second degré",
    group: "Première",
    description: "Forme développée et canonique, discriminant, racines, factorisation et signe du trinôme.",
  },
  {
    id: "derivation",
    title: "Dérivation",
    group: "Première",
    description: "Nombre dérivé, tangente, formules de dérivation et dérivée d’une fonction.",
  },
  {
    id: "applications-derivation",
    title: "Applications de la dérivation",
    group: "Première",
    description: "Étudier les variations, trouver des extrema et résoudre des problèmes d’optimisation.",
  },
  {
    id: "suites-numeriques",
    title: "Suites numériques",
    group: "Première",
    description: "Suites explicites et récurrentes, arithmétiques et géométriques.",
  },
  {
    id: "fonction-exponentielle",
    title: "Fonction exponentielle",
    group: "Première",
    description: "Propriétés, calculs, équations, dérivée et étude de fonctions.",
  },
  {
    id: "trigonometrie",
    title: "Trigonométrie",
    group: "Première",
    description: "Cercle trigonométrique, radians, sinus, cosinus et valeurs remarquables.",
  },
  {
    id: "produit-scalaire-geometrie",
    title: "Produit scalaire et géométrie",
    group: "Première",
    description: "Vecteurs, angles, orthogonalité, droites et cercles dans le plan.",
  },
  {
    id: "probabilites-conditionnelles",
    title: "Probabilités conditionnelles",
    group: "Première",
    description: "Arbres pondérés, conditionnement et indépendance.",
  },
  {
    id: "variables-aleatoires",
    title: "Variables aléatoires",
    group: "Première",
    description: "Lois de probabilité, espérance, variance et écart-type.",
  },
  {
    id: "algorithmique-python",
    title: "Algorithmique et Python",
    group: "Première",
    description: "Variables, conditions, boucles et fonctions appliquées aux maths.",
  },
  {
    id: "suites-recurrence",
    title: "Suites et récurrence",
    group: "Terminale",
    description: "Démonstration par récurrence, monotonie, suites bornées et convergence.",
  },
  {
    id: "limites-suites",
    title: "Limites de suites",
    group: "Terminale",
    description: "Limites finies ou infinies, opérations et comparaisons.",
  },
  {
    id: "limites-fonctions",
    title: "Limites de fonctions",
    group: "Terminale",
    description: "Limites en un point et à l’infini, asymptotes.",
  },
  {
    id: "continuite",
    title: "Continuité",
    group: "Terminale",
    description: "Continuité et théorème des valeurs intermédiaires.",
  },
  {
    id: "derivation-convexite",
    title: "Dérivation et convexité",
    group: "Terminale",
    description: "Fonctions composées, dérivée seconde, convexité et points d’inflexion.",
  },
  {
    id: "logarithme-neperien",
    title: "Logarithme népérien",
    group: "Terminale",
    description: "Propriétés de ln, équations, dérivée et limites.",
  },
  {
    id: "fonctions-trigonometriques",
    title: "Fonctions trigonométriques",
    group: "Terminale",
    description: "Étude de sinus et cosinus, dérivées et équations.",
  },
  {
    id: "primitives-equations-differentielles",
    title: "Primitives et équations différentielles",
    group: "Terminale",
    description: "Trouver une primitive, résoudre les équations différentielles du programme.",
  },
  {
    id: "calcul-integral",
    title: "Calcul intégral",
    group: "Terminale",
    description: "Intégrales, aires, propriétés et valeur moyenne.",
  },
  {
    id: "combinatoire-denombrement",
    title: "Combinatoire et dénombrement",
    group: "Terminale",
    description: "Compter les possibilités, arrangements et combinaisons.",
  },
  {
    id: "loi-binomiale",
    title: "Loi binomiale",
    group: "Terminale",
    description: "Épreuves de Bernoulli, probabilités, espérance et variance.",
  },
  {
    id: "sommes-variables-loi-grands-nombres",
    title: "Sommes de variables et loi des grands nombres",
    group: "Terminale",
    description: "Espérance, variance, concentration et comportement des moyennes.",
  },
  {
    id: "geometrie-espace",
    title: "Géométrie dans l’espace",
    group: "Terminale",
    description: "Vecteurs, droites, plans et représentations paramétriques.",
  },
  {
    id: "orthogonalite-distances",
    title: "Orthogonalité et distances",
    group: "Terminale",
    description: "Produit scalaire dans l’espace, vecteurs normaux, équations de plans et distances.",
  },
];
