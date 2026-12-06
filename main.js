// HAMBURGER MENU
const menuToggle = document.getElementById("menuToggle");
const sideMenu = document.getElementById("sideMenu");
const closeMenu = document.getElementById("closeMenu");
const menuOverlay = document.getElementById("menuOverlay");

function openMenu() {
    sideMenu.classList.add("open");
    menuOverlay.classList.add("show");
}

function closeMenuPanel() {
    sideMenu.classList.remove("open");
    menuOverlay.classList.remove("show");
}

if (menuToggle && sideMenu && closeMenu && menuOverlay) {
    menuToggle.addEventListener("click", openMenu);
    closeMenu.addEventListener("click", closeMenuPanel);
    menuOverlay.addEventListener("click", closeMenuPanel);
}

// CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm && formMessage) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        formMessage.textContent =
"Thank you! This is a demonstration form. Your message has not been sent.";

        contactForm.reset();
    });
}
