# Recipe Manager

Application web de gestion de recettes. L'interface est développée avec Angular et communique avec une API REST Symfony, qui enregistre les données dans Microsoft SQL Server.

## Sommaire

- [Aperçu](#aperçu)
- [Fonctionnalités](#fonctionnalités)
- [Technologies](#technologies)
- [Architecture](#architecture)
- [Démarrage rapide avec Docker](#démarrage-rapide-avec-docker)
- [Installation manuelle (sans Docker)](#installation-manuelle-sans-docker)
- [Routes de l'application](#routes-de-lapplication)
- [API REST](#api-rest)
- [Structure du projet](#structure-du-projet)

## Aperçu

### Liste des recettes

![Liste des recettes](docs/screenshots/recettes.png)

### Création d'une recette

![Création d'une recette](docs/screenshots/nv-recette.png)

### Gestion des catégories

![Gestion des catégories](docs/screenshots/categories.png)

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

| Partie           | Technologies principales                                             |
| ---------------- | -------------------------------------------------------------------- |
| Interface        | Angular 22, TypeScript, Angular Material, RxJS                       |
| API              | Symfony 8.1, PHP 8.4+, Doctrine ORM, Symfony Validator et Serializer |
| Base de données  | Microsoft SQL Server 2022                                            |
| Conteneurisation | Docker, Docker Compose                                               |

## Architecture

Le dépôt contient deux applications indépendantes orchestrées par Docker Compose :

- **`frontend/`** : interface Angular, servie sur `http://localhost:4200`.
- **`backend/`** : API REST Symfony, servie sur `http://localhost:8000`.
- **`db`** : instance Microsoft SQL Server 2022 avec création automatique de la base et exécution des migrations Doctrine au démarrage.

## Démarrage rapide avec Docker

Assurez-vous d'avoir **Docker** et **Docker Compose** installés, puis lancez l'ensemble de la stack depuis la racine du dépôt :

```bash
docker compose up --build
```
