
document.addEventListener("DOMContentLoaded", function () {

    // On récupère le bouton menu
    const menuToggle = document.getElementById("menuToggle");

    // On récupère le menu
    const nav = document.getElementById("nav");

    // Sécurité personnelle: vérifier leur existence
    if (!menuToggle || !nav) {
        console.error("menuToggle ou nav introuvable");
        return;
    }

    // Quand on clique sur le bouton
    menuToggle.addEventListener("click", function () {

        // On ajoute / enlève la classe "active"
        nav.classList.toggle("active");
    });

    // Fermer le menu après clic sur un lien (mobile)
    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
        });
    });
});