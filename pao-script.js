//DOM loaded
document.addEventListener("DOMContentLoaded", function () {

   // menu button retrieval
    const menuToggle = document.getElementById("menuToggle");

    //Menu nav recuperation
    const nav = document.getElementById("nav");

    //Self safety: check their existence
    if (!menuToggle || !nav) {
        console.error("menuToggle ou nav introuvable");
        return;
    }

    // When clicking on the button
    menuToggle.addEventListener("click", function () {

        //Add/remove "active" class
        nav.classList.toggle("active");
    });

     //Close menu after clicking a link (mobile)
    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
        });
    });
});

// Dark mode toggle function and event listener
document.addEventListener("DOMContentLoaded", function () {
    const switchBtn = document.getElementById("darkModeToggle");
    if (!switchBtn) return;

    const savedTheme = localStorage.getItem("theme");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;


    // Check if the toggle exists
    if  (savedTheme == "dark" || !savedTheme && systemDark){
        document.body.classList.add("dark");
        switchBtn.checked = true;
    }
    
    // Add click event listener
    switchBtn.addEventListener("change", function () {
        if (this.checked) {
            document.body.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.body.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }
    });
});


