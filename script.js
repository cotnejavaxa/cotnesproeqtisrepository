
// HAMBURGER MENU

const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");

if (hamburger && navbar) {
    hamburger.addEventListener("click", function () {
        navbar.classList.toggle("active");
    });
}


// DARK MODE

const themeSwitch = document.getElementById("themeSwitch");

// შევამოწმოთ, მანამდე რა რეჟიმი იყო არჩეული
const savedTheme = localStorage.getItem("theme");

// გვერდის გახსნისას შევინარჩუნოთ არჩეული რეჟიმი
if (savedTheme === "dark") {
    document.body.classList.add("dark");

    if (themeSwitch) {
        themeSwitch.checked = true;
    }
}

// Switch-ზე დაჭერისას რეჟიმის შეცვლა
if (themeSwitch) {
    themeSwitch.addEventListener("change", function () {

        if (themeSwitch.checked) {
            document.body.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            document.body.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }

    });
}

