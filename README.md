# Portfolio de Julien Volmerange

Site en français construit avec Next.js, React et TypeScript.

## Lancer en local

Installe Node.js 20.9 ou une version plus récente, puis ouvre PowerShell dans ce dossier.

```powershell
npm.cmd ci
npm.cmd run dev
```

Ouvre l’adresse affichée dans le terminal, généralement [http://localhost:3000](http://localhost:3000). Après la première installation, lance directement `npm.cmd run dev`. Les modifications apparaissent en enregistrant le fichier.

## Naviguer dans le portfolio

L’accueil présente les différentes rubriques sur un seul écran. La barre du haut et le menu mobile ouvrent les pages Projets, À propos, Expérience, Certifications, Mathématiques et Informations. La page Projets regroupe les réalisations personnelles et les projets de cours sous deux titres distincts. Chaque projet possède une fiche en lecture continue, avec ses parties de texte, ses images fournies et ses liens disponibles. La page Certifications affiche seulement les noms Python et TensorFlow. La page Mathématiques est un sommaire de chapitres sans liens individuels.

La page Expérience distingue les missions réalisées chez GeoSat des axes annoncés pour le stage BNPPF de janvier à février 2027. La page Informations donne accès au GitHub ; le LinkedIn sera ajouté quand son adresse exacte sera connue. Le CV n’est pas publié.

L’accueil affiche une version compacte du modèle 3D `public/models/model.glb`, également visible sur la page À propos. Le visualiseur conserve les textures du fichier et joue son animation d’attente lorsque les animations ne sont pas désactivées dans le navigateur.

La fiche Truffle IA contient une visualisation 3D inspirée du dossier `truffle-3d.zip` fourni. Le MLP existant est mis en évidence ; les autres branches et l’assemblage final représentent une architecture cible. L’animation ne lance aucun calcul de prédiction.
## Ajouter du contenu

Ouvre [content/portfolio.ts](content/portfolio.ts) pour modifier le profil, les projets et les certifications. Le programme de révision se trouve dans [content/math-program.ts](content/math-program.ts).

| Pour changer… | Modifie… |
| --- | --- |
| Le nom, la description de l’avatar, les centres d’intérêt ou les liens | `profile` |
| Les stages, leurs dates, missions et réalisations | `experiences` |
| Un projet fait à titre personnel | `personalProjects` |
| Les sites de révision à mentionner | `revisionSites` |
| Un projet de cours ou évalué | `trainingProjects` |
| Une certification | `certifications` |
| Les chapitres du programme de maths | `content/math-program.ts` |

Pour ajouter un projet, duplique un bloc existant, change son `id` et adapte le titre et la description. Utilise un identifiant unique, composé de minuscules, de chiffres ou de tirets. La carte et l’adresse de sa page de détail sont créées automatiquement. Pour ajouter une certification, indique seulement un `id` et un `title` dans `certifications`. L’ordre dans le fichier est celui de l’affichage.

Pour ajouter le jeu vidéo, un audit informatique ou une réalisation sur des machines virtuelles, ajoute un bloc dans `trainingProjects`. Indique le titre, une courte description et les technologies utilisées.

- `details` contient les parties de la fiche. Chaque partie a un `title` et un `text`.
- `links` ajoute des liens de ressources avec `label` et `url`. Les projets peuvent aussi utiliser `code` et `demo`.
- `photos` ajoute une galerie. Dépose les fichiers dans `public/images/` et ajoute une entrée avec le chemin `src` (par exemple `/images/mon-projet.png`), la description `alt`, la légende `caption` et les dimensions en pixels `width` et `height`. Pour un projet, la première image illustre aussi sa carte.
- Le programme de maths est rangé par `group` (`Bases`, `Première`, `Terminale`). Il présente les notions envisagées sans afficher d’état d’avancement.

## Vérifier et prévisualiser la version finale

```powershell
npm.cmd run build
npm.cmd run check
npm.cmd start
```

Le site prêt à héberger est généré dans `out/`.
