const year = new Date().getFullYear();
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = year;
});

const themeButton = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";

function updateThemeButton() {
  if (!themeButton) return;
  const dark = document.documentElement.dataset.theme === "dark";
  themeButton.setAttribute(
    "aria-label",
    dark ? "Activer le mode clair" : "Activer le mode sombre",
  );
  themeButton.innerHTML = `<span class="theme-icon">${dark ? "☼" : "◐"}</span><span class="theme-label">${dark ? "CLAIR" : "SOMBRE"}</span>`;
}
updateThemeButton();
themeButton?.addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  localStorage.setItem("portfolio-theme", dark ? "dark" : "light");
  updateThemeButton();
});
