# Journal de préparation — Application de parfums

Nom : Jeremy-James Noivo

## A — Installation et repérage

Commandes utilisées :

- npm install
- npm run dev

Rôle de Vite :

Vite est un outil de développement qui permet de démarrer
un serveur local, de compiler les fichiers du projet et
d'actualiser automatiquement la page lorsque le code est modifié.

Point d’entrée React et import des styles globaux :

Le point d'entrée React est src/main.jsx.
La fonction createRoot permet d'afficher le composant App
dans l'élément root du document HTML.

Les styles globaux sont importés dans main.jsx avec :

import "./assets/styles/index.scss";

Emplacement de Sass et des modules SCSS :

Sass est installé dans les devDependencies du fichier
package.json, avec la version 1.108.2.

Les styles globaux se trouvent dans src/assets/styles/.
Les modules SCSS des composants se trouvent dans
src/components/.

## B — Les trois bugs

| Bug | Manipulation de reproduction | Hypothèse avant correction | Cause et changement réalisé | Vérification |
| --- | --- | --- | --- | --- |
| Recherche | Rechercher tonka dans la barre de recherche. | La comparaison ne respecte pas la même casse. | Le filtre utilisait toUpperCase() alors que les noms utilisaient toLowerCase(). J'ai utilisé toLowerCase() pour les deux. | tonka et TONKA doivent retourner le même parfum. |
| Prix | Observer les prix affichés dans les cartes. | Une mauvaise propriété est transmise au composant Perfume. | La prop prix recevait p.categorie. Je l'ai remplacée par p.prix. | Les véritables prix sont affichés. |
| Style de la barre | Observer la barre de recherche. | Le nom de la classe SCSS est incorrect. | styles.searchbar ne correspondait pas à la classe searchBar. J'ai corrigé avec styles.searchBar. | La bordure et les coins arrondis sont visibles. |

## C à E — Les composants, l’état et les fonctions

Fichiers que j’ai créés :

- src/components/Favoris.jsx
- src/components/Favoris.module.scss
- src/components/EditPerfume.jsx
- src/components/EditPerfume.module.scss

Fichiers que j’ai modifiés :

- src/components/Content.jsx
- src/components/Perfume.jsx
- src/components/Perfume.module.scss

États que j’ai déclarés et rôle de chacun :

- filter : conserve le texte utilisé pour la recherche.
- parfums : conserve la liste des parfums et leurs propriétés.
- isFavorite : indique si un parfum est dans les favoris.
- edit : indique si un parfum est en cours de modification.
- Le brouillon du nom : conserve temporairement le nom saisi.
- L'état d'erreur : conserve le message de validation.

Les propriétés isFavorite et edit appartiennent aux objets
de la liste parfums.

Où se trouve la liste partagée ? Pourquoi ?

La liste partagée se trouve dans Content.jsx.

Elle est déclarée avec useState afin que les composants
Perfume, Favoris et EditPerfume utilisent les mêmes données.

Cela permet de synchroniser les modifications, les favoris,
le compteur et les suppressions.

Où se trouve le brouillon ? Quand est-il enregistré ?

Le brouillon se trouve dans EditPerfume.jsx.

Il est conservé dans un état local initialisé avec le nom
actuel du parfum.

Le nom est enregistré uniquement lorsque l'utilisateur
clique sur Enregistrer et que la saisie est valide.

Le bouton Annuler ferme la modification sans enregistrer
le brouillon.

Chemin d’un clic de favori jusqu’à la mise à jour de la page :

1. L'utilisateur clique sur le cœur dans Perfume.
2. Le composant appelle la fonction reçue en prop.
3. Content identifie le parfum grâce à son id.
4. La liste est mise à jour avec map() sans mutation directe.
5. La propriété isFavorite est inversée.
6. React actualise les composants concernés.
7. Le cœur, le compteur et la liste des favoris sont synchronisés.

Arguments transmis pour enregistrer un nom :

- L'identifiant unique du parfum.
- Le nouveau nom du parfum.

La méthode trim() permet de supprimer les espaces au début
et à la fin du nom.

Un nom vide ou composé uniquement d'espaces est refusé.

Lors de l'enregistrement, les autres propriétés du parfum
sont conservées et edit devient false.

Utilisation de children :

Le composant Favoris reçoit la prop children pour afficher
un paragraphe transmis par Content.jsx.

Cela permet au composant parent de personnaliser le contenu
affiché dans la section des favoris.

## F — Sass

Import d’un module dans mon JSX :

import styles from "./Favoris.module.scss";

import styles from "./EditPerfume.module.scss";

Les modules SCSS permettent d'appliquer des styles propres
à chaque composant.

Utilisation de l’imbrication et de la mixin xs :

L'imbrication Sass permet de regrouper les styles des
éléments enfants dans leur classe principale.

Les mixins existantes sont importées avec :

@use "../assets/styles/mixins" as mixin;

La mixin xs est utilisée avec :

@include mixin.xs {
  flex-direction: column;
}

Elle permet de placer les boutons verticalement sur les
petits écrans.

Les variables CSS existantes sont réutilisées :

- --primary
- --gray-1
- --gray-2

## Vérifications

| Essai | Résultat constaté |
| --- | --- |
| Recherche avec deux casses | À confirmer : tonka et TONKA affichent le même résultat. |
| Ajouter et retirer un favori depuis les deux emplacements | À confirmer : le cœur, la liste et le compteur sont synchronisés. |
| Recherche avec des favoris sélectionnés | À confirmer : les favoris restent conservés pendant la recherche. |
| Modifier un nom valide | Réussi : le nouveau nom est affiché. |
| Enregistrer un nom avec des espaces | Réussi : les espaces supplémentaires sont supprimés. |
| Saisie vide ou espaces seuls | Réussi : un message d'erreur apparaît et la modification reste ouverte. |
| Annuler puis rouvrir | Réussi : le nom enregistré précédemment est conservé. |
| Deux modifications simultanées | Réussi : chaque composant possède son propre brouillon. |
| Supprimer un parfum favori | Réussi : le parfum disparaît du catalogue et des favoris. |
| Recherche sans résultat | Réussi : un message est affiché. |
| Catalogue vide | Réussi : un message est affiché. |
| Affichage sur petit écran | Réussi : à 390 px, le catalogue est sur une colonne et les boutons de modification sont verticaux. |

## Bilan

Une difficulté et la démarche qui m’a permis de la résoudre :

Une difficulté rencontrée concernait la synchronisation
des favoris entre les cartes et la liste des favoris.

Au départ, chaque composant Perfume possédait son propre
état local pour les favoris.

La solution a été de déplacer la gestion des favoris dans
Content.jsx afin de disposer d'une seule liste partagée.

J'ai utilisé les props, useState, map() et filter() pour
mettre à jour les données sans modifier directement
les objets existants.

Ce travail m'a permis de mieux comprendre la gestion des
états, la communication entre les composants React,
la validation des saisies et l'utilisation de Sass pour
créer une interface responsive.