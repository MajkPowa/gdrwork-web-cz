const header = document.querySelector(".masthead");
const toggle = document.querySelector(".menu-toggle");
const menu = document.getElementById("mobile-menu");
toggle.hidden = false;
function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Zavřít navigaci" : "Otevřít navigaci");
  menu.hidden = !open;
}
toggle.addEventListener("click", () => setMenu(menu.hidden));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener("click", event => {
  if (!menu.hidden && (!header.contains(event.target) || event.target.closest("a"))) setMenu(false);
});
matchMedia("(min-width: 901px)").addEventListener("change", () => setMenu(false));
if (document.body.classList.contains("landing-page")) {
  const hero = document.querySelector("main section");
  if (hero) new IntersectionObserver(([entry]) => header.classList.toggle("on-paper", !entry.isIntersecting)).observe(hero);
}
