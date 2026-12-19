const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "メニューを開く" : "メニューを閉じる",
    );
    siteNav.classList.toggle("is-open", !isOpen);
  });
}

document.querySelectorAll('[data-heading]').forEach((element) => {
  element.textContent = getHeadingPlaceholderText();
});

document.querySelectorAll("[data-placeholder]").forEach((element) => {
  element.textContent = getPlaceholderText();
});

function getPlaceholderText() {
  return "何らかの文章が入ります。";
}

function getHeadingPlaceholderText() {
  return '見出し文';
}