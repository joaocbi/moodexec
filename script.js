const ctaButtons = document.querySelectorAll(".button");
const currentPage = document.body.dataset.page;
const navLinks = document.querySelectorAll("[data-nav]");

console.log("[Mood Solutions] Page loaded:", currentPage);

navLinks.forEach((link) => {
  if (link.dataset.nav === currentPage) {
    link.classList.add("active");
  }
});

ctaButtons.forEach((button) => {
  button.addEventListener("click", () => {
    console.log("[Mood Solutions] CTA clicked:", {
      page: currentPage,
      label: button.textContent?.trim(),
    });
  });
});
