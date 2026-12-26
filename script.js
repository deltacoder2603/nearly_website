const nav = document.querySelector(".nav");
const menuBtn = document.querySelector(".menu-btn");
const links = document.querySelector(".nav-links");

window.addEventListener("scroll", () => {
  nav?.classList.toggle("scrolled", window.scrollY > 8);
});

menuBtn?.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

links?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => links.classList.remove("open"));
});

const heroShot = document.querySelector("#hero-shot");
document.querySelectorAll("[data-shot]").forEach((button) => {
  button.addEventListener("click", () => {
    if (!heroShot) return;
    heroShot.src = button.dataset.shot;
    heroShot.alt = button.dataset.alt || "Nearly screenshot";
    document.querySelector("#product")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
