import { applyTheme, toggleTheme } from "./modules/theme.js";

const btnToggleTheme = document.querySelectorAll(".btn--theme-toggle");
const btnToggleBurger = document.querySelectorAll(".btn--burger");
const burgerMenu = document.querySelector(".burger-menu");

const toggleBurger = () => {
  burgerMenu.classList.toggle("burger-menu--open");
};

btnToggleTheme?.forEach((btn) => btn.addEventListener("click", toggleTheme));
btnToggleBurger?.forEach((btn) => btn.addEventListener("click", toggleBurger));

applyTheme();
