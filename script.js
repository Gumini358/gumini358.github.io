"use strict";

// Jevn rulling mellom seksjonene
const navigationLinks = document.querySelectorAll('a[href^="#"]');

navigationLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Mobilmeny
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

// Åpner og lukker mobilmenyen
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Lukk meny" : "Åpne meny"
    );
});

// Lukker menyen når en navigasjonslenke velges
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Åpne meny");
    });
});