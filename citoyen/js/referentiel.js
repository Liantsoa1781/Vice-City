
//Fonction pour charger la liste des referentiels
export async function chargerReferentiel() {
    const reponse = await fetch("http://localhost:3000/api/referentiel");

    if (!reponse.ok) {
        throw new Error("Impossible de charger le référentiel");
    }

    return await reponse.json();
}