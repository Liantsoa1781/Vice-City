// Récupère les éléments HTML nécessaires
const codeSuivi = document.getElementById("code-suivi");
const boutonCopier = document.getElementById("copier-code");

// Récupère le code de suivi enregistré dans le navigateur
const code = localStorage.getItem("codeSuivi");

// Affiche le code de suivi
if (code) {
    codeSuivi.textContent = code;
}

// Copie le code dans le presse-papier
boutonCopier.addEventListener("click", async () => {

    await navigator.clipboard.writeText(code);

    boutonCopier.textContent = "Code copié !";
});