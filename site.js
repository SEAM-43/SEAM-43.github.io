const b = document.querySelector(".menu-button");
const n = document.querySelector(".nav-links");

if (b && n) {
  b.addEventListener("click", () => {
    n.classList.toggle("open");

    b.setAttribute(
      "aria-expanded",
      n.classList.contains("open")
    );
  });
}

document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.querySelector(".menu-button");
    const navLinks = document.querySelector(".nav-links");

    if (menuButton && navLinks) {

        menuButton.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuButton.setAttribute("aria-expanded", isOpen);

        });

    }

});
