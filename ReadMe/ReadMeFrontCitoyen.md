# Vice City RepORT — Front citoyen

## Présentation

Le **front citoyen** permet aux habitants de Vice City de consulter et de suivre les signalements présents dans la ville.

L'application permet notamment de :

- consulter les signalements publics ;
- rechercher un signalement avec son code de suivi ;
- filtrer les signalements par catégorie ;
- parcourir les signalements avec une pagination ;
- consulter les informations d'un signalement ;
- créer un nouveau signalement ;
- ajouter une description et éventuellement une photo ;
- sélectionner une position sur le plan de la ville.

## Technologies utilisées

- HTML5
- CSS3
- JavaScript
- API REST
- Fetch API
- JavaScript ES Modules

Aucun framework frontend n'est utilisé pour cette partie du projet.

## Structure

```text
citoyen/
├── accueil.html
├── signalement.html
├── suivi.html
│
├── css/
│   ├── variables.css
│   ├── accueil.css
│   ├── signalement.css
│   └── suivi.css
│
└── js/
    ├── main.js
    ├── menu.js
    ├── referentiel.js
    ├── signalement.js
    └── suivi.js
```

## Fonctionnalités

### Accueil

La page d'accueil présente l'application et permet d'accéder aux principales fonctionnalités :

- signaler un problème ;
- suivre un signalement ;
- consulter les signalements.

### Création d'un signalement

Le citoyen peut renseigner :

- une catégorie ;
- une sous-catégorie ;
- une description ;
- une photo ;
- une position sur le plan.

Les champs sont contrôlés côté JavaScript avant l'envoi à l'API.

### Suivi d'un signalement

Le citoyen peut saisir son code de suivi afin de retrouver son signalement.

Les informations récupérées depuis l'API peuvent notamment afficher :

- la référence ;
- la catégorie ;
- la sous-catégorie ;
- la description ;
- le statut ;
- la photo lorsqu'elle existe.

### Liste des signalements

La liste est récupérée depuis l'API avec :

```text
GET /api/signalements
```

La liste peut être filtrée par catégorie :

```text
GET /api/signalements?categorie=NATURE
```

La pagination est également gérée avec le paramètre `page` :

```text
GET /api/signalements?page=2
```

La pagination affiche :

```text
Précédent    Page 2 / 3    Suivant
```

## API

L'application communique avec l'API locale :

```text
http://localhost:3000/api
```

Les données sont échangées au format JSON.

Le référentiel est utilisé pour récupérer les informations nécessaires à l'affichage des catégories et sous-catégories.

## Lancement

L'API doit être démarrée avant d'utiliser le front citoyen.

Une fois l'API disponible sur :

```text
http://localhost:3000
```

ouvrir le front citoyen avec un serveur web local.

## Accessibilité

Le projet prend en compte plusieurs principes d'accessibilité :

- utilisation de labels associés aux champs ;
- messages d'erreur accessibles ;
- navigation au clavier ;
- focus visible ;
- boutons désactivés lorsque nécessaire ;
- textes alternatifs pour les images.