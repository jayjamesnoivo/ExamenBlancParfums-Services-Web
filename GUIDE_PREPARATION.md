# Guide de préparation — Parfums, état et événements

*ServicesWeb · Indices progressifs pour l’examen blanc*

Avancez dans l’ordre des parties. Avant d’ouvrir un indice, reproduisez le symptôme et écrivez une hypothèse. Les noms proposés pour les actions et les props sont des noms de votre application, pas des fonctions fournies par React.

## Les trois bugs

<details>
<summary>Recherche — premier indice</summary>

Comparez la transformation de la saisie et celle des noms. Les deux côtés de la comparaison doivent utiliser la même convention de casse.

</details>

<details>
<summary>Prix — premier indice</summary>

Vérifiez d’abord la donnée initiale. Suivez ensuite sa transmission entre le `map()` de `Content` et le composant `Perfume`.

</details>

<details>
<summary>Style de recherche — premier indice</summary>

Comparez le nom de la classe dans le fichier SCSS, la propriété lue sur l’objet `styles` et la classe réellement présente dans l’inspecteur.

</details>

## Construire l’état partagé

`Content` doit posséder les données qui servent à la fois au catalogue et au composant `Favoris`. Vous pouvez initialiser sa liste en parcourant les données d’origine avec `map()` et en créant une copie de chaque objet avec ses deux booléens.

Pour inverser le favori d’un parfum, parcourez le tableau précédent. Remplacez l’objet dont l’identifiant correspond et retournez les autres objets tels quels. Le cœur doit refléter la prop reçue après cette mise à jour.

Le composant `Perfume` ne conserve plus une deuxième version locale du booléen. Une recherche peut retirer une carte de l’affichage ; l’état conservé par `Content` reste disponible.

## Créer `Favoris`

Commencez par créer et exporter le composant. Importez-le dans son parent et vérifiez un affichage simple avant d’ajouter la liste.

Les favoris sont calculés depuis la liste du parent avec `filter()`. Leur nombre est la longueur du tableau reçu. Vous n’avez pas besoin d’un deuxième état pour le compteur.

Chaque bouton « Retirer » doit appeler le callback reçu avec l’identifiant de son entrée. Pour `children`, fournissez un contenu entre les balises du composant, puis rendez cette prop à l’endroit choisi dans le composant enfant.

## Créer et relier l’éditeur

Un brouillon est une saisie temporaire. Il doit appartenir à `EditPerfume`, tandis que le nom enregistré appartient au tableau de `Content`.

1. Créez le composant avec ses props, puis importez `useState`.
2. Déclarez le brouillon et l’erreur au début de la fonction du composant.
3. Reliez le champ à son état et écrivez son gestionnaire de changement.
4. Écrivez le gestionnaire d’enregistrement : nettoyer, vérifier, afficher l’erreur ou appeler le callback.
5. Dans le parent, associez l’identifiant au nom reçu et remplacez uniquement le bon objet.
6. Reliez l’annulation pour fermer l’éditeur sans sauvegarder le brouillon.

| Action dans le parent | Argument(s) à lui fournir |
| --- | --- |
| Inverser le favori | Identifiant du parfum. |
| Supprimer | Identifiant du parfum. |
| Ouvrir ou annuler l’édition | Identifiant du parfum. |
| Enregistrer le nom | Identifiant du parfum et nouveau nom. |

Dans le `map()`, une fonction peut retenir l’identifiant courant et transmettre ensuite le texte produit par l’éditeur. L’éditeur n’a alors qu’à fournir le nouveau nom à sa prop d’enregistrement.

En alternant entre `Perfume` et `EditPerfume`, l’éditeur est retiré de l’affichage à la fermeture. À la prochaine ouverture, un nouvel éditeur initialise son brouillon depuis le nom enregistré. L’argument initial de `useState` ne resynchronise pas automatiquement un composant déjà monté.

## Sass : repères

- Les styles communs sont chargés par `src/assets/styles/index.scss` avec `@use`.
- Les nouveaux composants importent leurs modules `.module.scss` dans leur JSX.
- L’imbrication décrit les éléments internes d’un composant.
- Le fichier `_mixins.scss` fournit la mixin `xs`. Observez son utilisation dans `Content.module.scss`, puis adaptez le mécanisme aux actions de l’éditeur.
- `@use` doit apparaître avant les règles de style du fichier qui l’emploie.

## Pour contrôler votre travail

Refaites un essai qui échouait avant votre correction. Contrôlez aussi un autre parfum. Une modification de texte doit préserver son identifiant, son prix et son statut de favori. Vérifiez le champ vide, l’annulation, la recherche et une suppression.

## Références

- [React — État partagé](https://react.dev/learn/sharing-state-between-components)
- [React — Mise à jour des tableaux](https://react.dev/learn/updating-arrays-in-state)
- [React — Transmettre des props et children](https://react.dev/learn/passing-props-to-a-component)
- [Sass — @use](https://sass-lang.com/documentation/at-rules/use/)
- [Sass — Mixins](https://sass-lang.com/documentation/at-rules/mixin/)
