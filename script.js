// Small progressive enhancements: mobile navigation, footer year and safe placeholder links.
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

// Prevent placeholder credential links from jumping to the top of the page.
// Replace href="#" with the public credential URL when available.
document.querySelectorAll('.cert-card[href="#"]').forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    const credential = card.dataset.credential || "This certification";
    alert(`Add the public verification URL for ${credential} in index.html.`);
  });
});
