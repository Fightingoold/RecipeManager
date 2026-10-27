# Recipe Manager

Application web de gestion de recettes. L'interface est développée avec Angular et communique avec une API REST Symfony, qui enregistre les données dans Microsoft SQL Server.

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Prérequis](#prérequis)
- [Installation et lancement](#installation-et-lancement)
- [Routes de l'application](#routes-de-lapplication)
- [API REST](#api-rest)
- [Structure du projet](#structure-du-projet)

## Fonctionnalités

### Recettes

- Consulter la liste des recettes et le détail d'une recette
- Créer, modifier et supprimer une recette
- Associer une ou plusieurs catégories à une recette
- Valider les champs des formulaires

### Catégories

- Consulter, créer, modifier et supprimer des catégories
- Générer automatiquement un slug à partir du nom
- Associer les catégories aux recettes

## Technologies

| Partie | Technologies principales |
| --- | --- |
| Interface | Angular 22, TypeScript, Angular Material, RxJS |
| API | Symfony 8.1, PHP 8.4+, Doctrine ORM, Symfony Validator et Serializer |
| Base de données | Microsoft SQL Server |
| Outil d'administration de la base | SQL Server Management Studio (SSMS, facultatif) |

## Architecture

Le dépôt contient deux applications indépendantes :

- **`frontend/`** : interface Angular, servie en développement sur `http://localhost:4200`.
- **`backend/`** : API REST Symfony, servie en développement sur `http://localhost:8000`.

Le navigateur envoie des requêtes HTTP (JSON) depuis Angular à Symfony. Symfony utilise Doctrine ORM pour lire et écrire dans SQL Server. Une recette peut être associée à plusieurs catégories, et une catégorie à plusieurs recettes.

## Prérequis

Installez les outils suivants avant de démarrer :

- PHP 8.4 ou une version ultérieure, avec Composer
- L'extension PHP **PDO_SQLSRV**, compatible avec votre version de PHP
- Node.js et npm
- Une instance Microsoft SQL Server accessible depuis votre machine

SSMS est facultatif : il permet d'administrer SQL Server, mais n'est pas nécessaire pour lancer les applications.

## Installation et lancement

### 1. Configurer la base de données

Créez une base de données dans votre instance SQL Server, puis créez le fichier local `backend/.env.local`. Renseignez les paramètres suivants avec les valeurs de votre environnement :

```dotenv
DB_HOST=127.0.0.1
DB_NAME=RecipeManager
DB_USER=votre_utilisateur
DB_PASSWORD=votre_mot_de_passe
CORS_ALLOW_ORIGIN='^https?://(localhost|127\.0\.0\.1)(:[0-9]+)?$'
```

Le compte indiqué doit avoir les droits nécessaires sur la base. Adaptez `DB_HOST`, `DB_NAME`, `DB_USER` et `DB_PASSWORD` à votre configuration SQL Server.

> `backend/.env.local` contient des paramètres locaux et potentiellement sensibles : ne publiez jamais vos identifiants et ne les ajoutez pas au dépôt.

### 2. Installer le backend et créer les tables

Dans un terminal, à la racine du dépôt :

```bash
cd backend
composer install
php bin/console doctrine:migrations:migrate
```

La commande de migration crée ou met à jour le schéma de la base de données. Vérifiez que la connexion SQL Server est configurée avant de l'exécuter.

### 3. Démarrer l'API

Dans le dossier `backend`, lancez le serveur PHP intégré :

```bash
php -S localhost:8000 -t public
```

L'API est alors accessible à l'adresse `http://localhost:8000`.

### 4. Installer et démarrer l'interface

Ouvrez un second terminal à la racine du dépôt, puis exécutez :

```bash
cd frontend
npm install
npm start
```

Ouvrez ensuite `http://localhost:4200/recipes` dans votre navigateur. Laissez les deux serveurs actifs pendant l'utilisation de l'application.

### Configuration CORS

En développement, Symfony autorise les origines locales définies par `CORS_ALLOW_ORIGIN` dans `backend/.env.local`. La configuration se trouve dans [`backend/config/packages/nelmio_cors.yaml`](backend/config/packages/nelmio_cors.yaml). Si l'interface ne parvient pas à contacter l'API, vérifiez cette valeur ainsi que l'adresse `http://localhost:8000`.

## Routes de l'application

| URL | Fonction |
| --- | --- |
| `/recipes` | Liste des recettes |
| `/recipes/new` | Création d'une recette |
| `/recipes/:id` | Détail d'une recette |
| `/recipes/:id/edit` | Modification d'une recette |
| `/categories` | Liste des catégories |
| `/categories/new` | Création d'une catégorie |
| `/categories/:id/edit` | Modification d'une catégorie |

Dans les routes, `:id` représente l'identifiant de la recette ou de la catégorie.

## API REST

Toutes les routes de l'API sont préfixées par `/api` et renvoient des données JSON.

### Recettes

| Méthode | Route | Action |
| --- | --- | --- |
| `GET` | `/api/recipes` | Récupérer toutes les recettes |
| `GET` | `/api/recipes/{id}` | Récupérer une recette |
| `POST` | `/api/recipes` | Créer une recette |
| `PUT` | `/api/recipes/{id}` | Modifier une recette |
| `DELETE` | `/api/recipes/{id}` | Supprimer une recette |

### Catégories

| Méthode | Route | Action |
| --- | --- | --- |
| `GET` | `/api/categories` | Récupérer toutes les catégories |
| `POST` | `/api/categories` | Créer une catégorie |
| `PUT` | `/api/categories/{id}` | Modifier une catégorie |
| `DELETE` | `/api/categories/{id}` | Supprimer une catégorie |

## Structure du projet

```text
RecipeManager/
├── backend/
│   ├── config/       # Configuration Symfony
│   ├── migrations/   # Migrations Doctrine
│   ├── src/
│   │   ├── Controller/Api/
│   │   ├── Entity/
│   │   └── Repository/
│   └── composer.json
├── frontend/
│   ├── src/app/
│   │   ├── models/
│   │   ├── pages/
│   │   └── services/
│   ├── angular.json
│   └── package.json
└── README.md
```
