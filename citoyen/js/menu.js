const boutonMenu = document.querySelector(".menu-button");
const navigation = document.querySelector(".navigation");

// Rendre visible la liste des menus
if (boutonMenu && navigation) {
    boutonMenu.addEventListener("click", () => {
        navigation.classList.toggle("ouvert");

        const menuOuvert = navigation.classList.contains("ouvert");

        boutonMenu.setAttribute("aria-expanded", menuOuvert);
    });
}