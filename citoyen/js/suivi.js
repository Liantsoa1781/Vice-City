import { chargerReferentiel } from "./referentiel.js";

// Récupère le formulaire de recherche
const formulaire = document.querySelector(".formulaire");

// Récupère le champ contenant le code de suivi
const codeSuivi = document.getElementById("code-suivi");

// Récupère la zone qui affichera le résultat
const resultatSignalement = document.getElementById("resultat-signalement");

const listeSignalement = document.getElementById("liste-signalements");

const categories = document.getElementById("filtre-categorie");

const boutonFiltrer = document.getElementById("bouton-filtre");

const pagination = document.getElementById("pagination");
let pageActuelle = 1;

// Détecte l'envoi du formulaire
formulaire.addEventListener("submit", async (event) => {

    // Empêche le rechargement de la page
    event.preventDefault();

    // Récupère le code saisi par l'utilisateur
    const code = codeSuivi.value.trim();

    // Vérifie que le champ n'est pas vide
    if (code === "") {
        return;
    }

    try {

        // Recherche le signalement dans l'API
        const signalement = await rechercherSignalement(code);

        // Affiche le résultat dans la console
        console.log("Signalement trouvé :", signalement);

        // Affiche les informations du signalement et Affiche la photo uniquement si le signalement en possède une
        resultatSignalement.innerHTML = `
            <h2>Votre signalement</h2>

            <p>
                <strong>Référence :</strong>
                ${signalement.reference}
            </p>

            <p>
                <strong>Catégorie :</strong>
                ${signalement.categorie}
            </p>

            <p>
                <strong>Sous-catégorie :</strong>
                ${signalement.sousCategorie}
            </p>

            <p>
                <strong>Description :</strong>
                ${signalement.description}
            </p>

            ${signalement.photoUrl ? `
                <div>
                    <strong>Photo :</strong>
                    <img
                        src="${signalement.photoUrl}"
                        alt="Photo du signalement"
                    >
                </div>
            ` : ""}

            <p>
                <strong>Statut :</strong>
                ${signalement.statut}
            </p>
        `;

    } catch (erreur) {

        // Affiche l'erreur dans la console
        console.error(erreur);

    }
});

// Recherche un signalement avec son code de suivi
async function rechercherSignalement(code) {

    // Envoie une requête à l'API
    const reponse = await fetch(
        `http://localhost:3000/api/suivi/${code}`
    );

    // Vérifie si le signalement existe
    if (!reponse.ok) {
        throw new Error("Signalement introuvable");
    }

    // Transforme la réponse JSON en objet JavaScript
    return await reponse.json();
}

// Affiche les signalements dans la page
function afficherSignalements(signalements) {

    // Vide la liste avant de l'afficher
    listeSignalement.innerHTML = "";

    // Parcourt tous les signalements
    signalements.donnees.forEach((signalement) => {

        // Crée un élément pour le signalement
        const article = document.createElement("article");

        // Ajoute les informations du signalement
        article.innerHTML = `
            <h2>${signalement.reference}</h2>

            <p>
                <strong>Catégorie :</strong>
                ${signalement.categorie}
            </p>

            <p>
                <strong>Sous-catégorie :</strong>
                ${signalement.sousCategorie}
            </p>

            <p>
                <strong>Description :</strong>
                ${signalement.description}
            </p>

            <p>
                <strong>Statut :</strong>
                ${signalement.statut}
            </p>
        `;

        // Ajoute le signalement dans la liste
        listeSignalement.appendChild(article);
    });

    afficherPagination(signalements.pagination);
}

// Charge les signalements depuis l'API
async function chargerSignalements(page = 1, categorie = "") {

    let url = `http://localhost:3000/api/signalements?page=${page}`;

    if (categorie !== "") {
        url += `&categorie=${categorie}`;
    }

    const reponse = await fetch(url);

    if (!reponse.ok) {
        throw new Error("Impossible de charger les signalements");
    }

    return await reponse.json();
}

//Charger et Afficher la page avec la categorie choisie et la page
async function chargerEtAfficher(page) {

    try {

        const categorieChoisie = categories.value;

        const signalements = await chargerSignalements(
            page,
            categorieChoisie
        );

        pageActuelle = page;

        afficherSignalements(signalements);

    } catch (erreur) {

        console.error(erreur);

        listeSignalement.textContent =
            "Impossible de charger les signalements.";
    }
}

function afficherCategorie(referentiel){

    referentiel.categories.forEach((categorie) => {

        const option = document.createElement("option");

        option.value = categorie.code;
        option.textContent = categorie.libelle;

        categories.appendChild(option);
    });
}

//Charger la liste des signalements
chargerReferentiel()
    .then((referentiel) => {

        console.log("Référentiel récupéré :", referentiel);

        afficherCategorie(referentiel);
    })
    .catch((erreur) => {

        console.error(erreur);
    });

//Charger la page avec le filtre ou sans
chargerEtAfficher(1);

boutonFiltrer.addEventListener("click", () => {

    pageActuelle = 1;

    chargerEtAfficher(1);
});

function allerPagePrecedente() {

    if (pageActuelle > 1) {

        chargerEtAfficher(pageActuelle - 1);
    }
}

function allerPageSuivante(nombrePages) {

    if (pageActuelle < nombrePages) {

        chargerEtAfficher(pageActuelle + 1);
    }
}

//Fonction pour afficher les boutons de pagination
function afficherPagination(informationsPagination) {

    // Vide la pagination avant de la recréer
    pagination.innerHTML = "";


    // Récupère le nombre total de pages envoyé par l'API
    const nombrePages = informationsPagination.pages;


    // --------------------------------------------------
    // BOUTON "PRÉCÉDENT"
    // --------------------------------------------------

    // Crée le bouton "Précédent"
    const boutonPrecedent = document.createElement("button");

    boutonPrecedent.type = "button";
    boutonPrecedent.textContent = "Précédent";

    // Désactive le bouton si nous sommes sur la première page
    boutonPrecedent.disabled = pageActuelle === 1;

    // Passe à la page précédente au clic
    boutonPrecedent.addEventListener(
        "click",
        allerPagePrecedente
    );

    // Ajoute le bouton dans la pagination
    pagination.appendChild(boutonPrecedent);


    // --------------------------------------------------
    // AFFICHAGE DE LA PAGE ACTUELLE
    // --------------------------------------------------

    // Crée un élément pour afficher "Page X / Y"
    const textePage = document.createElement("span");

    // Affiche la page actuelle et le nombre total de pages
    textePage.textContent =
        `Page ${pageActuelle} / ${nombrePages}`;

    // Ajoute le texte dans la pagination
    pagination.appendChild(textePage);


    // --------------------------------------------------
    // BOUTON "SUIVANT"
    // --------------------------------------------------

    // Crée le bouton "Suivant"
    const boutonSuivant = document.createElement("button");

    boutonSuivant.type = "button";
    boutonSuivant.textContent = "Suivant";

    // Désactive le bouton si nous sommes sur la dernière page
    boutonSuivant.disabled = pageActuelle === nombrePages;

    // Passe à la page suivante au clic
    boutonSuivant.addEventListener("click", () => {

        allerPageSuivante(nombrePages);

    });

    // Ajoute le bouton dans la pagination
    pagination.appendChild(boutonSuivant);
}
