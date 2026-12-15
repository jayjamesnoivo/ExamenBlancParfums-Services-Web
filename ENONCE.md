# Examen blanc — Faire évoluer l’application de parfums

_ServicesWeb · React, Vite et Sass · Préparation individuelle_

**Durée indicative : 2 heures.**

## Votre point de départ

Vous reprenez l’application de parfums utilisée en classe : les composants `App`, `Header`, `Content`, `Perfume` et `Footer`, les dix photographies, les données et la structure Sass sont fournis.

Vous devez comprendre ce projet, corriger trois bugs et ajouter des fonctionnalités inspirées de la liste de tâches : modifier un élément, le supprimer et changer son état. Ici, le booléen sert à marquer un parfum comme favori.

**Vous devez réellement créer les composants `Favoris` et `EditPerfume`, leurs fichiers `.module.scss`, de nouveaux états avec `useState`, des fonctions et les branchements entre composants. Ces deux fichiers JSX ne sont pas fournis dans le départ.**

La recherche et le cœur local existent déjà. Le cœur sera transformé pour fonctionner avec un état partagé. Les boutons de l’en-tête et le menu mobile restent ceux de la démonstration et ne sont pas à développer dans cet exercice.

Les images et les informations initiales proviennent de l’archive de l’enseignante. `SOURCES.md` précise les préparations techniques. Les changements de noms sont des saisies personnelles dans une copie en mémoire ; un rechargement rétablit les données initiales.

## A — Comprendre et lancer le projet — 10 points

1. Ouvrez dans VS Code le dossier contenant `package.json`.
2. Identifiez les commandes pour installer les dépendances et lancer l’application.
3. Observez le projet avant de modifier son code.
4. Dans `REPONSES.md`, indiquez les commandes employées, le rôle de Vite, le point d’entrée React et le fichier qui importe les styles globaux.
5. Repérez Sass dans les dépendances, le fichier global `index.scss` et un module `.module.scss`.

Le projet de départ doit démarrer avant la création de vos nouveaux composants.

## B — Diagnostiquer trois bugs — 15 points

Pour chaque bug : reproduisez le problème, écrivez une hypothèse, corrigez sa cause et refaites l’essai. Les fonctionnalités demandées plus loin ne sont pas des bugs supplémentaires à découvrir.

| Bug | Symptôme à reproduire                                                | Résultat attendu                                               |
| --- | -------------------------------------------------------------------- | -------------------------------------------------------------- |
| 1   | Une recherche comme `tonka` ne retrouve pas le parfum correspondant. | La recherche retrouve un nom, quelle que soit la casse saisie. |
| 2   | La zone de prix affiche des familles olfactives.                     | Elle affiche le prix issu du fichier des données.              |
| 3   | La barre de recherche a perdu sa bordure et sa forme arrondie.       | Les règles prévues dans son module SCSS sont appliquées.       |

Consignez dans votre journal la cause précise et une manipulation de vérification pour chacun des trois bugs.

## C — Créer un état partagé et transmettre des fonctions — 20 points

### C1 — Déclarer votre état dans `Content`

Le fichier `produits.mjs` contient les données initiales. Dans `Content.jsx`, créez vous-même un état React contenant la liste des parfums et son setter.

Lors de l’initialisation, chaque objet doit posséder `isFavorite: false` et `edit: false`, en conservant les propriétés existantes. Utilisez ensuite cette liste d’état pour l’affichage et la recherche.

Le filtre de recherche possède déjà son état ; conservez-le. Le nombre de favoris sera calculé à partir de la liste des parfums.

### C2 — Déplacer la gestion des favoris

Créez dans `Content` une fonction qui reçoit un identifiant et inverse uniquement le booléen `isFavorite` du parfum ciblé, sans mutation.

Adaptez ensuite `Perfume` :

- retirez son état local de favori ;
- recevez le booléen et une fonction d’action en props ;
- au clic sur le cœur ou le bouton de favori, appelez la fonction reçue ;
- appliquez la classe SCSS `active` selon le booléen reçu.

Dans le `map()` de `Content`, fournissez à chaque carte une fonction qui connaît l’identifiant de ce parfum. La donnée partagée reste dans `Content`.

**Vérifiez :** un parfum choisi reste favori après une recherche qui masque sa carte, puis après le retour à la liste complète.

## D — Créer le composant `Favoris` et utiliser `children` — 15 points

Créez `src/components/Favoris.jsx` et `src/components/Favoris.module.scss`. Exportez le composant, importez-le dans `Content` et utilisez-le dans la page.

Le composant reçoit :

| Prop proposée | Rôle                                                                        |
| ------------- | --------------------------------------------------------------------------- |
| `parfums`     | Tableau des parfums favoris, calculé dans `Content`.                        |
| `onRemove`    | Fonction du parent permettant de retirer un favori grâce à son identifiant. |
| `children`    | Contenu JSX fourni par le parent entre les balises du composant.            |

Il doit afficher un titre, le nombre de favoris, leurs noms et un bouton « Retirer » pour chaque entrée. Si la liste est vide, affichez un message adapté. Utilisez une clé stable dans la liste.

Au clic sur « Retirer », transmettez le bon identifiant à la fonction reçue. La liste des favoris et le cœur de la carte doivent se mettre à jour ensemble.

Depuis `Content`, placez un paragraphe d’introduction entre les balises de `Favoris`. Affichez ce contenu avec `children` dans le nouveau composant. Le texte de ce paragraphe appartient au parent.

## E — Supprimer et modifier, comme dans la todo — 25 points

### E1 — Ajouter la suppression

Créez l’action de suppression dans `Content`. Ajoutez un bouton « Supprimer » dans `Perfume` et reliez-le à cette action en passant une fonction par les props.

Seul le parfum choisi doit disparaître. S’il était favori, son nom et le compteur des favoris doivent aussi s’actualiser. Gérez le cas où le catalogue ou la recherche ne contient plus aucun résultat.

### E2 — Créer `EditPerfume` et ses états locaux

Créez `src/components/EditPerfume.jsx` et `src/components/EditPerfume.module.scss`. Importez vous-même `useState` et déclarez :

- un état pour le nom en cours de saisie, initialisé avec le nom enregistré ;
- un état pour le message d’erreur, initialisé avec une chaîne vide.

Votre composant reçoit le parfum à modifier, une fonction d’enregistrement et une fonction d’annulation. Il affiche un libellé, **un input et deux boutons : « Enregistrer » et « Annuler »**.

Écrivez les gestionnaires d’événements et reliez-les : `onChange` pour la saisie, `onClick` pour les boutons. Aucun formulaire, `onSubmit` ni traitement de la touche Entrée n’est demandé.

### E3 — Relier l’éditeur au parent

Dans `Content`, créez les actions d’ouverture, d’annulation et d’enregistrement.

1. « Modifier » passe `edit` à `true` sur le bon objet.
2. L’affichage conditionnel remplace sa carte `Perfume` par votre `EditPerfume`.
3. La saisie modifie uniquement le brouillon local.
4. « Enregistrer » nettoie le texte avec `trim()`. Un texte vide ou composé d’espaces affiche une erreur et garde l’éditeur ouvert.
5. Pour un texte valide, l’éditeur appelle la fonction reçue avec le nouveau nom. Le parent lui associe l’identifiant, vérifie aussi le texte et remplace le bon objet sans mutation.
6. L’enregistrement ferme l’édition et conserve l’identifiant, le prix, la catégorie, l’image et le statut de favori.
7. « Annuler » ferme l’édition sans remplacer le nom enregistré.

Conservez une clé fondée sur l’identifiant pour chaque entrée. Si plusieurs éditeurs sont ouverts, leurs brouillons doivent rester indépendants.

## F — Utiliser Sass et les modules SCSS — 15 points

Les deux nouveaux composants doivent utiliser **leurs propres fichiers `.module.scss`**, importés dans leur JSX avec un objet `styles`.

Travail demandé :

- présenter la liste de favoris et disposer ses boutons ;
- présenter le champ et les actions de l’éditeur ;
- utiliser l’imbrication Sass pour les éléments internes d’au moins un nouveau composant ;
- charger le fichier de mixins existant avec `@use` et utiliser sa mixin `xs` avec `@include` ;
- sur un écran de 576 px ou moins, disposer les actions de l’éditeur verticalement ;
- réutiliser les couleurs de l’application avec ses variables CSS.

Les règles communes restent dans les partiels globaux existants. La structure de `Content.module.scss` donne un exemple d’utilisation des mixins. Les propriétés `--primary`, `--gray-1` ou `--gray-2` sont des variables CSS définies dans un fichier SCSS.

## Vérifications finales

| Essai                                                       | Résultat attendu                                            |
| ----------------------------------------------------------- | ----------------------------------------------------------- |
| Rechercher `TONKA`, puis `tonka`                            | Le même parfum est retrouvé.                                |
| Ajouter puis retirer un favori depuis sa carte              | Le cœur, le récapitulatif et le compteur restent cohérents. |
| Retirer un favori depuis `Favoris`                          | La carte perd aussi son statut de favori.                   |
| Rechercher un autre parfum après deux ajouts aux favoris    | Le compteur conserve le total de la sélection.              |
| Modifier un parfum favori                                   | Son nouveau nom apparaît aussi dans les favoris.            |
| Enregistrer un nom entouré d’espaces                        | Les espaces aux extrémités sont retirés.                    |
| Enregistrer un champ vide ou composé d’espaces              | Une erreur apparaît et l’éditeur reste ouvert.              |
| Annuler, puis rouvrir                                       | Le dernier nom enregistré est retrouvé.                     |
| Modifier deux parfums indépendamment                        | Chaque texte reste associé au bon identifiant.              |
| Supprimer un parfum favori                                  | La carte et son entrée dans les favoris disparaissent.      |
| Rechercher un nom inexistant ou supprimer tout le catalogue | Un message adapté apparaît, sans erreur.                    |
| Réduire la largeur à 390 px                                 | Les actions de l’éditeur sont disposées verticalement.      |

## Organisation et remise

| Partie                                       | Temps indicatif | Points d’autoévaluation |
| -------------------------------------------- | --------------- | ----------------------- |
| A — Vite et prise en main                    | 10 min          | 10                      |
| B — Trois bugs                               | 15 min          | 15                      |
| C — État partagé et callbacks                | 20 min          | 20                      |
| D — Création de `Favoris` et `children`      | 20 min          | 15                      |
| E — Suppression et création de `EditPerfume` | 40 min          | 25                      |
| F — Sass et vérifications                    | 15 min          | 15                      |
| **Total**                                    | **120 min**     | **100**                 |

Déposez le projet et `REPONSES.md` selon les indications de l’enseignante, en excluant `node_modules` et `dist` de l’archive.

Dans le journal, expliquez où se trouvent la liste partagée et le brouillon local, quels arguments sont transmis lors de l’enregistrement et comment `children` est utilisé. La préparation vise à comprendre les mécanismes et à savoir les adapter à d’autres composants.
