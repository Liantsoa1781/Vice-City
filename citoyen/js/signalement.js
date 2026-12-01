const categorie = document.getElementById("categorie");
const sousCategorie = document.getElementById("sous-categorie");

const description = document.getElementById("description");
const compteur = document.getElementById("compteur");

const photo = document.getElementById('photo');
const apercuPhoto = document.getElementById('apercu-photo');
const labelPhoto = document.getElementById("label-photo");

const formulaire = document.querySelector(".formulaire");

const erreurCategorie = document.getElementById("erreur-categorie");
const erreurPhoto = document.getElementById("erreur-photo");
const erreurDescription = document.getElementById("erreur-description");

const boutonPosition = document.querySelector(".bouton-position");
const informationPosition = document.getElementById("information-position");
let positionUtilisateur = null;

const plan = document.getElementById("plan");
const imagePlan = document.getElementById("plan-image");
const marqueur = document.getElementById("marqueur");

let point = {
    x: 500,
    y: 400
};

let referentiel = null;

const danger = document.getElementById("danger");
const messageDanger = document.getElementById("message-danger");

//Fonction pour charger la liste des referentiels
async function chargerReferentiel() {
    const reponse = await fetch("http://localhost:3000/api/referentiel");

    if (!reponse.ok) {
        throw new Error("Impossible de charger le référentiel");
    }

    referentiel = await reponse.json();
}

//Fonction pour charger la liste des categories
function afficherCategories() {
    referentiel.categories.forEach((categorieApi) => {
        const option = document.createElement("option");

        option.value = categorieApi.code;
        option.textContent = categorieApi.libelle;

        categorie.appendChild(option);
    });
}

//Fonction pour afficher les sous categories
function afficherSousCategories() {
    const codeCategorie = categorie.value;

    sousCategorie.innerHTML = "";

    if (codeCategorie === "") {
        sousCategorie.disabled = true;

        const option = document.createElement("option");
        option.value = "";
        option.textContent = "Choisissez d'abord une catégorie";

        sousCategorie.appendChild(option);

        return;
    }

    const categorieChoisie = referentiel.categories.find(
        (categorieApi) => categorieApi.code === codeCategorie
    );

    categorieChoisie.sousCategories.forEach((sousCategorieApi) => {
        const option = document.createElement("option");

        option.value = sousCategorieApi.code;
        option.textContent = sousCategorieApi.libelle;

        if (!sousCategorieApi.enSaison) {
            option.disabled = true;
            option.textContent += ` (${sousCategorieApi.saison})`;
        }

        sousCategorie.appendChild(option);
    });

    sousCategorie.disabled = false;
}

chargerReferentiel()
    .then(() => {
        afficherCategories();
    })
    .catch((erreur) => {
        console.error(erreur);
    });

categorie.addEventListener("change", () => {
    afficherSousCategories();
});

//Compter le nombre de caracteres dans la description
if(description && compteur){
    description.addEventListener("input", () => {
        const longeurDescription = description.value.length;

        compteur.textContent = longeurDescription + " / 1000 caractères";

        // console.log(longeurDescription);
    });
}

//Fonction pour recuperer la sousCategorie choisie
function recupererSousCategorieChoisie() {
    const codeCategorie = categorie.value;
    const codeSousCategorie = sousCategorie.value;

    const categorieChoisie = referentiel.categories.find(
        (categorieApi) => categorieApi.code === codeCategorie
    );

    if (!categorieChoisie) {
        return null;
    }

    return categorieChoisie.sousCategories.find(
        (sousCategorieApi) => sousCategorieApi.code === codeSousCategorie
    );
}

sousCategorie.addEventListener("change", () => {
    const sousCategorieChoisie = recupererSousCategorieChoisie();

    console.log(sousCategorieChoisie);
});

//Afficher une photo séléctionnée
if(photo && apercuPhoto){
    photo.addEventListener("change", () => {
        //On transforme la liste FileList en un Array
       const listeFichier = Array.from(photo.files);

        listeFichier.forEach((fichier) => {
            const url = URL.createObjectURL(fichier);
            const img = document.createElement("img");
            img.src = url;

            apercuPhoto.appendChild(img);
        });
    });
}

//Gérer la localisation
if (boutonPosition && informationPosition) {
    boutonPosition.addEventListener("click", () => {

        if (!navigator.geolocation) {
            informationPosition.textContent =
                "La géolocalisation n'est pas disponible sur votre navigateur.";
            return;
        }

        informationPosition.textContent =
            "Recherche de votre position...";

        //Renvoie la position actuelle de l'utilisateur
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                positionUtilisateur = {
                    latitude,
                    longitude
                };

                informationPosition.textContent =
                    `Position trouvée : ${latitude}, ${longitude}`;
            },
            () => {
                informationPosition.textContent =
                    "Impossible de récupérer votre position.";
            }
        );
    });
}

// Affiche un message lorsque le signalement est déclaré dangereux
if (danger && messageDanger) {
    danger.addEventListener("change", () => {

        // Vérifie si la case est cochée
        if (danger.checked) {
            messageDanger.textContent =
                "En cas de danger immédiat pour les personnes, appelez le 911.";
        } else {
            messageDanger.textContent = "";
        }
    });
}

//Fonction pour charger le plan
async function chargerPlan() {
    try {
        //API pour récupérer le SVG du plan au navigateur
        const reponse = await fetch("http://localhost:3000/api/plan.svg");

        if (!reponse.ok) {
            throw new Error("Impossible de charger le plan");
        }

        const svg = await reponse.text();

        const blob = new Blob([svg], {
            type: "image/svg+xml"
        });

        imagePlan.src = URL.createObjectURL(blob);

    } catch (erreur) {
        console.error(erreur);
    }
}

chargerPlan();

function versPlan(event, image) {
    return {
        x: (event.offsetX / image.clientWidth) * 1000,
        y: 800 - (event.offsetY / image.clientHeight) * 800
    };
}

function versEcran(point) {
    return {
        left: `${point.x / 10}%`,
        top: `${100 - point.y / 8}%`
    };
}

function choisir(pointChoisi) {
    point = pointChoisi;

    const position = versEcran(point);

    marqueur.style.left = position.left;
    marqueur.style.top = position.top;

    marqueur.hidden = false;
}

if (plan && imagePlan) {
    console.log("Le plan est prêt");

    imagePlan.addEventListener("click", (event) => {
        // console.log("J'ai cliqué sur le plan");

        const nouveauPoint = versPlan(event, imagePlan);

        choisir(nouveauPoint);
    });
}

// Envoie le signalement à l'API
async function envoyerSignalement(donnees) {
    const reponse = await fetch("http://localhost:3000/api/signalements", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(donnees)
    });

    if (!reponse.ok) {
        throw new Error("Impossible de créer le signalement");
    }

    return await reponse.json();
}


// Validation du formulaire
if (formulaire && categorie && erreurCategorie) {

    // Détecte l'envoi du formulaire
    formulaire.addEventListener("submit", (event) => {

        // Empêche le formulaire de s'envoyer automatiquement
        event.preventDefault();

        // Vérifie qu'une catégorie a été choisie
        if (categorie.value === "") {
            erreurCategorie.textContent = "Veuillez choisir une catégorie.";
            categorie.setAttribute("aria-invalid", "true");
            return;
        }

        // Supprime l'erreur si une catégorie a bien été choisie
        erreurCategorie.textContent = "";
        categorie.setAttribute("aria-invalid", "false");

        // Vérifie que la description n'est pas vide
        if (description.value.trim() === "") {
            erreurDescription.textContent = "Veuillez décrire le problème.";
            description.setAttribute("aria-invalid", "true");
            return;
        }

        // Supprime l'erreur si la description est renseignée
        erreurDescription.textContent = "";
        description.setAttribute("aria-invalid", "false");

        // Récupère les informations de la sous-catégorie choisie
        const sousCategorieChoisie = recupererSousCategorieChoisie();

        // Vérifie si une photo est obligatoire pour cette sous-catégorie
        if (
            sousCategorieChoisie &&
            sousCategorieChoisie.photoObligatoire &&
            photo.files.length === 0
        ) {
            alert("Une photo est obligatoire pour cette sous-catégorie.");
            return;
        }

        // Vérifie le type et la taille de la photo
        if (photo.files.length > 0) {

            const fichier = photo.files[0];

            // Vérifie que le format est accepté
            const typesAutorises = [
                "image/jpeg",
                "image/png",
                "image/webp"
            ];

            if (!typesAutorises.includes(fichier.type)) {
                erreurPhoto.textContent =
                    "La photo doit être au format JPEG, PNG ou WebP.";
                return;
            }

            // Vérifie que la photo ne dépasse pas 2 Mo
            if (fichier.size > 2097152) {
                erreurPhoto.textContent =
                    "La photo ne doit pas dépasser 2 Mo.";
                return;
            }

            // Supprime le message d'erreur si la photo est valide
            erreurPhoto.textContent = "";
        }


        // Prépare les données du signalement à envoyer à l'API
        const donnees = {
            categorie: categorie.value,
            sousCategorie: sousCategorie.value,
            description: description.value.trim(),
            x: point.x,
            y: point.y,
            danger: danger.checked
        };

        // Envoie les données à l'API
        envoyerSignalement(donnees)
            .then((resultat) => {
                console.log("Signalement créé :", resultat);

                // Récupère le code de suivi retourné par l'API
                const codeSuivi = resultat.codeSuivi;

                // Enregistre le code dans le navigateur
                localStorage.setItem("codeSuivi", codeSuivi);

                // Redirige vers la page de confirmation
                window.location.href = "confirmation.html";
            })
            .catch((erreur) => {
                console.error(erreur);
            });
    });
}