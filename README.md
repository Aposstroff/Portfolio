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

La barre du haut ouvre des pages distinctes pour les projets personnels, les projets de cours, les certifications et les maths. Chaque fiche peut présenter des panneaux Résumé, Détails, Galerie et Liens. Les flèches permettent de parcourir les groupes supplémentaires sur un même écran. Les pages sont conçues pour tenir sur un écran courant et peuvent défiler sur une fenêtre très basse ou si le texte est agrandi.
## Ajouter du contenu

Ouvre [content/portfolio.ts](content/portfolio.ts). Tu retrouves au même endroit le profil, les deux listes de projets, les certifications et les cours de maths.

| Pour changer… | Modifie… |
| --- | --- |
| Le nom, la description de l’avatar, les centres d’intérêt ou les liens | `profile` |
| Un projet fait à titre personnel | `personalProjects` |
| Les sites de révision à mentionner | `revisionSites` |
| Un projet de cours ou évalué | `trainingProjects` |
| Une certification | `certifications` |
| Le niveau général ou les sujets révisés | `maths.level` ou `maths.topics` |

Pour ajouter une fiche, duplique un bloc existant, change son `id` et adapte le titre et la description. Utilise un identifiant unique dans sa rubrique, composé de minuscules, de chiffres ou de tirets. La carte et l’adresse de sa page de détail sont créées automatiquement. L’ordre dans le fichier est celui de l’affichage.

Pour ajouter le jeu vidéo, un audit informatique ou une réalisation sur des machines virtuelles, ajoute un bloc dans `trainingProjects`. Indique le titre, une courte description et les technologies utilisées.

- `details` contient les parties de la fiche. Chaque partie a un `title` et un `text`.
- `links` ajoute des liens de ressources avec `label` et `url`. Les projets peuvent aussi utiliser `code` et `demo`.
- `photos` ajoute une galerie. Dépose les fichiers dans `public/images/` et ajoute une entrée avec le chemin `src` (par exemple `/images/mon-projet.png`), la description `alt`, la légende `caption` et les dimensions en pixels `width` et `height`. Pour un projet, la première image illustre aussi sa carte.
- Une certification peut passer de `Prévue` à `En préparation`, puis à `Obtenue`. Ajoute `name`, `issuer`, `date` ou `url` à la certification lorsqu’ils sont connus. Les cours de maths peuvent avoir un `level` individuel.

## Vérifier et prévisualiser la version finale

```powershell
npm.cmd run build
npm.cmd run check
npm.cmd start
```

Le site prêt à héberger est généré dans `out/`.
