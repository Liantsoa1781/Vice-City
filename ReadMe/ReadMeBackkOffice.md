# Vice City RepORT — Back-office

## Présentation

Le **back-office** est l'interface destinée aux agents de la ville.

Il permet de consulter et de gérer les signalements reçus depuis le front citoyen.

L'objectif est de faciliter le traitement des signalements, leur suivi et leur mise à jour.

## Technologies utilisées

- Angular
- TypeScript
- HTML
- CSS
- API REST

## Fonctionnalités

Le back-office permet notamment de :

- consulter la liste des signalements ;
- rechercher et filtrer les signalements ;
- consulter le détail d'un signalement ;
- consulter son statut ;
- modifier le statut d'un signalement ;
- consulter les informations nécessaires au traitement du signalement.

## Structure

```text
back-office/
├── src/
│   ├── app/
│   │   ├── ...
│   │   └── ...
│   │
│   ├── assets/
│   └── ...
│
├── angular.json
├── package.json
└── tsconfig.json
```

## Communication avec l'API

Le back-office communique avec l'API REST de Vice City RepORT.

L'API est disponible localement à :

```text
http://localhost:3000/api
```

Les données sont échangées au format JSON.

Les principales ressources utilisées concernent les signalements, leur détail et leur statut.

## Lancement

Installer les dépendances :

```bash
npm install
```

Puis démarrer l'application Angular :

```bash
ng serve
```

L'application est ensuite accessible à l'adresse indiquée par Angular dans le terminal, généralement :

```text
http://localhost:4200
```

L'API doit également être démarrée pour que les données puissent être récupérées.

## Organisation du projet

Le back-office est développé avec Angular afin de gérer l'interface de manière dynamique.

Les composants sont responsables de l'affichage des différentes parties de l'application et les services permettent de communiquer avec l'API.

La navigation entre les différentes pages est gérée avec le routeur Angular.

## API

Le back-office utilise notamment les endpoints liés aux signalements afin de :

- récupérer les signalements ;
- récupérer le détail d'un signalement ;
- récupérer les informations nécessaires à son traitement ;
- modifier les informations autorisées par l'API.