"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".mobile-menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (menuButton && mobileMenu) {
    function setMenuState(isOpen) {
      mobileMenu.classList.toggle("is-open", isOpen);
      menuButton.classList.toggle("is-open", isOpen);

      menuButton.setAttribute("aria-expanded", String(isOpen));

      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    }

    menuButton.addEventListener("click", () => {
      setMenuState(!mobileMenu.classList.contains("is-open"));
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && mobileMenu.classList.contains("is-open")) {
        setMenuState(false);
        menuButton.focus();
      }
    });
  }

  const footerYear = document.getElementById("footer-year");

  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }
});
