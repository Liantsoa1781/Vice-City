// Récupère le formulaire de recherche
const formulaire = document.querySelector(".formulaire");

// Récupère le champ contenant le code de suivi
const codeSuivi = document.getElementById("code-suivi");

// Récupère la zone qui affichera le résultat
const resultatSignalement = document.getElementById("resultat-signalement");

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