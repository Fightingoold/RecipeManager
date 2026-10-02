# Recipe Manager

Application web de gestion de recettes développée avec Angular et Symfony.

Le projet repose sur une architecture séparant le frontend et le backend :

- **Frontend** : Angular 22
- **Backend** : Symfony
- **API** : API REST
- **Base de données** : Microsoft SQL Server
- **Gestion de la base de données** : SQL Server Management Studio (SSMS)

L'objectif du projet est de mettre en pratique le développement d'une application web complète avec une séparation claire entre l'interface utilisateur, l'API et la base de données.

---

## Fonctionnalités

### Recettes

- Affichage de toutes les recettes
- Consultation d'une recette
- Création d'une recette
- Modification d'une recette
- Suppression d'une recette
- Association de plusieurs catégories à une recette
- Validation des formulaires

### Catégories

- Affichage de toutes les catégories
- Création d'une catégorie
- Modification d'une catégorie
- Suppression d'une catégorie
- Génération automatique du slug
- Association avec les recettes

---

## Technologies

### Frontend

- Angular 22
- TypeScript
- Angular Material
- RxJS
- HTML
- CSS

### Backend

- Symfony
- PHP
- Doctrine ORM
- Symfony Serializer
- Symfony Validator
- Nelmio CORS
- Doctrine Migrations

### Base de données

- Microsoft SQL Server
- SQL Server Management Studio (SSMS)

---

## Architecture

Le projet est organisé en deux applications distinctes :

Recipe Manager/
│
├── frontend/
│ └── Application Angular
│
├── Tutosymfony/
│ └── API Symfony
│
└── README.md

Angular est responsable de l'ensemble de l'interface utilisateur.

Symfony fonctionne uniquement comme une API REST. Il ne sert pas de pages HTML.

La communication entre les deux applications se fait via des requêtes HTTP utilisant principalement des données au format JSON.

┌──────────────────┐
│ Angular │
│ Frontend │
└────────┬─────────┘
│
│ HTTP / JSON
▼
┌──────────────────┐
│ Symfony │
│ REST API │
└────────┬─────────┘
│
│ Doctrine ORM
▼
┌──────────────────┐
│ SQL Server │
│ Database │
└──────────────────┘
│
▼
SSMS
API REST

L'API Symfony est accessible sur :

http://localhost:8000
Recettes
Méthode Endpoint Description
GET /api/recipes Récupérer toutes les recettes
GET /api/recipes/{id} Récupérer une recette
POST /api/recipes Créer une recette
PUT /api/recipes/{id} Modifier une recette
DELETE /api/recipes/{id} Supprimer une recette
Catégories
Méthode Endpoint Description
GET /api/categories Récupérer toutes les catégories
POST /api/categories Créer une catégorie
PUT /api/categories/{id} Modifier une catégorie
DELETE /api/categories/{id} Supprimer une catégorie
Routes Angular

L'application Angular est accessible sur :

http://localhost:4200
Recettes
Route Fonction
/recipes Liste des recettes
/recipes/new Création d'une recette
/recipes/:id Détail d'une recette
/recipes/:id/edit Modification d'une recette
Catégories
Route Fonction
/categories Liste des catégories
/categories/new Création d'une catégorie
/categories/:id/edit Modification d'une catégorie
Base de données

Le projet utilise Microsoft SQL Server comme système de gestion de base de données.

La base peut être administrée avec SQL Server Management Studio (SSMS).

Les principales entités de l'application sont :

Recipe
Categories

Une recette peut être associée à plusieurs catégories grâce à une relation ManyToMany.

Recipe
│
│ ManyToMany
│
▼
Categories

Doctrine ORM est utilisé par Symfony pour communiquer avec SQL Server et gérer les entités.

Les migrations Doctrine permettent de faire évoluer la structure de la base de données.

Installation
Prérequis

Pour lancer le projet, les éléments suivants sont nécessaires :

Node.js
npm
PHP
Composer
Microsoft SQL Server
SQL Server Management Studio (SSMS)
Installation du backend

Se placer dans le dossier Symfony :

cd Tutosymfony

Installer les dépendances PHP :

composer install
Configuration de la base de données

La connexion à SQL Server est configurée avec la variable DATABASE_URL.

Les informations sensibles doivent être placées dans un fichier local :

Tutosymfony/.env.local

Exemple :

DATABASE_URL="sqlsrv://USER:PASSWORD@127.0.0.1:1433/DATABASE"

Les valeurs USER, PASSWORD et DATABASE doivent être adaptées à votre environnement SQL Server.

Le fichier .env.local contient des informations sensibles et ne doit pas être envoyé sur GitHub.

Migrations

Pour exécuter les migrations :

php bin/console doctrine:migrations:migrate
Lancer le serveur Symfony

Le projet utilise actuellement le serveur PHP intégré :

php -S localhost:8000 -t public

L'API est alors disponible sur :

http://localhost:8000
Installation du frontend

Se placer dans le dossier Angular :

cd frontend

Installer les dépendances :

npm install

Lancer le serveur de développement :

ng serve

L'application est alors disponible sur :

http://localhost:4200
Configuration CORS

Le backend autorise les requêtes provenant de l'application Angular :

http://localhost:4200

La configuration CORS se trouve dans :

Tutosymfony/config/packages/nelmio_cors.yaml

Cela permet à Angular de communiquer avec l'API Symfony pendant le développement local.

Organisation du backend
Tutosymfony/
│
├── config/
│ └── packages/
│
├── migrations/
│
├── public/
│
├── src/
│ ├── Controller/
│ │ └── Api/
│ │ ├── CategoryController.php
│ │ └── RecipeController.php
│ │
│ ├── Entity/
│ │ ├── Categories.php
│ │ └── Recipe.php
│ │
│ └── Repository/
│ ├── CategoriesRepository.php
│ └── RecipeRepository.php
│
├── .env
├── .env.local
├── composer.json
└── symfony.lock
Organisation du frontend
frontend/
│
├── src/
│ ├── app/
│ │ │
│ │ ├── models/
│ │ │ └── recipe.ts
│ │ │
│ │ ├── pages/
│ │ │ ├── recipe-list/
│ │ │ ├── recipe-detail/
│ │ │ ├── recipe-form/
│ │ │ ├── category-list/
│ │ │ └── category-form/
│ │ │
│ │ ├── services/
│ │ │ ├── recipe.ts
│ │ │ └── category.ts
│ │ │
│ │ ├── app.config.ts
│ │ ├── app.routes.ts
│ │ ├── app.ts
│ │ └── app.html
│ │
│ ├── main.ts
│ └── styles.css
│
├── package.json
└── angular.json
Gestion des formulaires

Les formulaires Angular utilisent :

Angular Forms
Angular Material
Validation côté frontend

Les champs obligatoires sont contrôlés avant l'envoi des données à l'API.

Par exemple, une recette doit posséder :

un titre valide ;
une description ;
une durée comprise entre 1 et 1440 minutes.

Les catégories possèdent également un nom obligatoire.

Sécurité et variables d'environnement

Les informations sensibles ne doivent jamais être directement présentes dans le code source ou dans le dépôt Git.

La configuration locale utilise notamment :

Tutosymfony/.env.local

Ce fichier doit être ignoré par Git.

Exemple de configuration :

DATABASE_URL="sqlsrv://USER:PASSWORD@127.0.0.1:1433/DATABASE"

Le mot de passe réel de la base de données ne doit jamais être publié sur GitHub.

Pour partager le projet, seule une configuration générique doit être indiquée dans la documentation.

Objectifs du projet

Ce projet m'a permis de travailler sur plusieurs aspects du développement web :

Création d'une API REST avec Symfony
Création d'une interface avec Angular
Communication frontend / backend
Utilisation de TypeScript
Utilisation d'Angular Material
Gestion d'une base de données SQL Server
Utilisation de Doctrine ORM
Création et gestion des migrations
Relations entre entités
Opérations CRUD
Gestion des formulaires
Validation des données
Routing Angular
Services Angular
Gestion du CORS
Séparation frontend / backend
Organisation d'une application web complète
Lancement du projet

Pour utiliser l'application en développement, deux serveurs doivent être lancés.

1. Backend

Dans Tutosymfony :

php -S localhost:8000 -t public 2. Frontend

Dans frontend :

ng serve

Puis ouvrir :

http://localhost:4200
Statut du projet

Projet fonctionnel.

Les fonctionnalités principales sont actuellement implémentées :

Gestion des recettes
Gestion des catégories
CRUD complet
Association recettes / catégories
API REST Symfony
Interface Angular
Validation des formulaires
Connexion à SQL Server
