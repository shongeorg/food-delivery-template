const STORAGE_THEME_KEY = "theme";
const THEMES = {
  DARK: "dark",
  LIGHT: "light",
};
const ATTRIBUTES = {
  DATA_THEME: "data-theme",
};

export const applyTheme = () => {
  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY);
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? THEMES.DARK
    : THEMES.LIGHT;

  document.documentElement.setAttribute(
    ATTRIBUTES.DATA_THEME,
    savedTheme || systemTheme,
  );
};

export const toggleTheme = () => {
  const current = document.documentElement.getAttribute(ATTRIBUTES.DATA_THEME);
  const target = current === THEMES.DARK ? THEMES.LIGHT : THEMES.DARK;

  document.documentElement.setAttribute(ATTRIBUTES.DATA_THEME, target);
  localStorage.setItem(STORAGE_THEME_KEY, target);
};

// const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
// mediaQuery.addEventListener("change", (e) => {
//   if (!localStorage.getItem(STORAGE_THEME_KEY)) {
//     applyTheme();
//   }
// });
