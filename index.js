import { applyTheme, toggleTheme } from "./modules/theme.js";

const btnToggleTheme = document.querySelectorAll(".btn--theme-toggle");
const btnToggleBurger = document.querySelectorAll(".btn--burger");
const btnCloseBurger = document.querySelectorAll(".btn--burger-close");
const burgerMenu = document.querySelector(".burger-menu");

const toggleBurger = (e) => {
  e.preventDefault();
  e.stopPropagation();
  burgerMenu?.classList.toggle("burger-menu--open");
};

const closeBurger = (e) => {
  e.preventDefault();
  e.stopPropagation();
  burgerMenu?.classList.remove("burger-menu--open");
};

// Theme toggle
btnToggleTheme?.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    toggleTheme();
  });
});

// Burger open
btnToggleBurger?.forEach((btn) => {
  btn.addEventListener("click", toggleBurger);
});

// Burger close
btnCloseBurger?.forEach((btn) => {
  btn.addEventListener("click", closeBurger);
});

// Close on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && burgerMenu?.classList.contains("burger-menu--open")) {
    burgerMenu.classList.remove("burger-menu--open");
  }
});

// Close on click outside
document.addEventListener("click", (e) => {
  if (burgerMenu?.classList.contains("burger-menu--open")) {
    const isClickInsideMenu = burgerMenu.contains(e.target);
    const isClickOnBurgerBtn = Array.from(btnToggleBurger || []).some((btn) =>
      btn.contains(e.target),
    );

    if (!isClickInsideMenu && !isClickOnBurgerBtn) {
      burgerMenu.classList.remove("burger-menu--open");
    }
  }
});

// Apply saved/system theme
applyTheme();

// Register service worker for PWA
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/service-worker.js").catch(() => {
      // Ignore registration errors in development
    });
  });
}
