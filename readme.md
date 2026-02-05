# 💸 BudgetZen

BudgetZen est une application web de gestion de budget personnel développée en **JavaScript vanilla**.  
Elle permet de suivre ses **revenus et dépenses**, de les organiser par **catégories**, et de les visualiser via des **graphiques interactifs**.

👉 Projet réalisé dans une logique **MVP**, avec une architecture claire et sans framework.

---

## ✨ Fonctionnalités

### 🧾 Transactions
- Ajout / suppression de transactions (revenus & dépenses)
- Catégorisation des transactions
- Filtre par mois
- Validation des champs
- Feedback utilisateur (toast)

### 📊 Dashboard
- Solde global
- Total des revenus et des dépenses
- Dernières transactions
- Graphiques dynamiques (Chart.js)
- Message explicite en cas d’absence de données

### 🗂️ Catégories
- Ajout et suppression de catégories
- Couleurs personnalisées
- Utilisées automatiquement dans les transactions et graphiques

### 📈 Rapports
- Visualisation détaillée par mois
- Dépenses par catégorie (bar chart)
- Répartition revenus / dépenses (pie chart)

### 📁 Import / Export
- Export des transactions au format CSV
- Import CSV (restauration des données)

### 📱 Responsive
- Adapté mobile / tablette / desktop
- Tableaux scrollables sur mobile
- Graphiques adaptatifs

---

## 🛠️ Stack technique

- **HTML5**
- **CSS3** (Flexbox, Grid, responsive)
- **JavaScript ES6**
- **Chart.js**
- **LocalStorage**
- Aucun framework / aucune librairie lourde

---

## 🧠 Architecture
/js
├─ data → gestion des données (transactions, catégories)
├─ ui → logique d’interface par page
├─ utils → fonctions utilitaires (filtres, calculs, CSV)
└─ main.js → point d’entrée


👉 Séparation claire entre :
- logique métier
- manipulation du DOM
- utilitaires

---

## 🚀 Lancer le projet

1. Cloner le dépôt
2. Ouvrir `index.html` dans un navigateur  
   *(ou via Live Server)*

Aucune installation nécessaire.

---

## 📸 Aperçu

*(Ajoute ici 2–3 screenshots : accueil, dashboard, rapports)*

---

## 🎯 Objectifs pédagogiques

- Maîtriser le JavaScript sans framework
- Comprendre le cycle de rendu DOM
- Gérer un état applicatif simple
- Implémenter des graphiques dynamiques
- Soigner l’UX et le responsive

---

## 🔍 Améliorations possibles

- Édition des transactions
- Dark mode
- Authentification
- Version React (V2)

---

## 👤 Auteur

Projet réalisé par **Kévin**  
Développeur web junior
