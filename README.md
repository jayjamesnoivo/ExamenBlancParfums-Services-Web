# 🌸 ATELIER MATERI — Application de parfums

![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Sass](https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📖 Présentation du projet

Ce projet a été réalisé dans le cadre d'un examen blanc du cours
de Services Web.

L'objectif est de développer et d'améliorer une application Web
interactive de catalogue de parfums en utilisant React, Vite
et Sass.

L'application permet de consulter, rechercher, modifier et
supprimer des parfums, ainsi que de gérer une liste de favoris
dynamique.

---

## ✨ Fonctionnalités

- Affichage du catalogue de parfums.
- Recherche insensible aux majuscules et minuscules.
- Affichage des prix et des familles olfactives.
- Ajout et retrait de parfums dans les favoris.
- Compteur dynamique des favoris.
- Synchronisation des favoris avec le catalogue.
- Modification du nom d'un parfum.
- Validation des champs de modification.
- Suppression des espaces inutiles avec trim().
- Annulation des modifications.
- Modification simultanée de plusieurs parfums.
- Suppression de parfums du catalogue.
- Gestion des recherches sans résultat.
- Gestion du catalogue et des favoris vides.
- Interface responsive adaptée aux appareils mobiles.

---

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| React | Création des composants et gestion des états |
| JavaScript | Logique et interactions de l'application |
| JSX | Structure des composants React |
| Vite | Serveur de développement et compilation |
| Sass / SCSS | Mise en forme de l'interface |
| CSS Modules | Styles propres à chaque composant |
| ESLint | Vérification de la qualité du code |
| Git | Gestion des versions |
| GitHub | Hébergement du code source |

---

## 📂 Structure du projet

```text
ServicesWeb_Examen_blanc_Parfums/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Content.jsx
│   │   ├── Content.module.scss
│   │   ├── EditPerfume.jsx
│   │   ├── EditPerfume.module.scss
│   │   ├── Favoris.jsx
│   │   ├── Favoris.module.scss
│   │   ├── Footer.jsx
│   │   ├── Footer.module.scss
│   │   ├── Header.jsx
│   │   ├── Header.module.scss
│   │   ├── HeaderXsMenu.jsx
│   │   ├── HeaderXsMenu.module.scss
│   │   ├── Perfume.jsx
│   │   └── Perfume.module.scss
│   ├── data/
│   │   └── produits.mjs
│   ├── App.jsx
│   ├── App.module.scss
│   └── main.jsx
│
├── .gitignore
├── ENONCE.md
├── GUIDE_PREPARATION.md
├── REPONSES.md
├── SOURCES.md
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

---

## 🧩 Composants principaux

| Composant | Description |
|---|---|
| Content | Gestion centralisée du catalogue et des états |
| Perfume | Affichage individuel d'un parfum |
| Favoris | Affichage et gestion de la liste des favoris |
| EditPerfume | Modification et validation du nom d'un parfum |
| Header | En-tête de l'application |
| HeaderXsMenu | Menu pour les petits écrans |
| Footer | Pied de page |

---

## 🚀 Installation et démarrage

### 1. Cloner le dépôt

```bash
git clone https://github.com/jayjamesnoivo/ExamenBlancParfums-Services-Web.git
```

### 2. Accéder au dossier du projet

```bash
cd ExamenBlancParfums-Services-Web
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Démarrer le serveur de développement

```bash
npm run dev
```

L'application est accessible par défaut à l'adresse suivante :

http://localhost:5173/

---

## ⚙️ Commandes disponibles

| Commande | Description |
|---|---|
| npm install | Installer les dépendances |
| npm run dev | Démarrer le serveur de développement |
| npm run build | Compiler le projet pour la production |
| npm run lint | Vérifier la qualité du code |
| npm run preview | Prévisualiser la version compilée |

---

## 🧪 Vérifications effectuées

- [x] Compilation du projet avec Vite.
- [x] Vérification du code avec ESLint.
- [x] Recherche avec majuscules et minuscules.
- [x] Affichage des prix.
- [x] Ajout et retrait des favoris.
- [x] Conservation des favoris pendant une recherche.
- [x] Synchronisation des modifications avec les favoris.
- [x] Validation d'un nom vide.
- [x] Ouverture simultanée de plusieurs éditeurs.
- [x] Suppression d'un parfum favori.
- [x] Gestion d'une recherche sans résultat.
- [x] Gestion d'un catalogue vide.

---

## 🎓 Objectifs pédagogiques

Ce projet permet de mettre en pratique les notions suivantes :

- Création et réutilisation de composants React.
- Gestion des états avec useState().
- Communication entre composants avec les props.
- Utilisation de la prop children.
- Gestion des événements onClick et onChange.
- Rendu conditionnel.
- Manipulation des tableaux avec map() et filter().
- Mise à jour immuable des états.
- Utilisation des identifiants et des clés React.
- Validation des saisies utilisateur.
- Utilisation de Sass et des mixins.
- Développement d'une interface responsive.
- Gestion des versions avec Git et GitHub.

---

## 📝 Documentation

- `ENONCE.md` : consignes de l'examen blanc.
- `REPONSES.md` : journal de préparation et réponses.
- `GUIDE_PREPARATION.md` : guide de préparation.
- `SOURCES.md` : sources et références du projet.

---

## 📌 Informations complémentaires

Les modifications apportées au catalogue et aux favoris sont
conservées dans les états React pendant l'utilisation de
l'application.

Aucune base de données ni sauvegarde permanente n'est utilisée.
Les données sont réinitialisées lors du rechargement de la page.

Ce projet est réalisé à des fins pédagogiques et ne constitue
pas le site officiel de la marque ATELIER MATERI.

---

## 👨‍💻 Auteur

**Jeremy-James Noivo**

- Cours : Services Web
- Projet : Examen blanc — Application de parfums

---

<p align="center">
  Développé avec React, Vite et Sass
  <br>
  © 2026 Jeremy-James Noivo
</p>