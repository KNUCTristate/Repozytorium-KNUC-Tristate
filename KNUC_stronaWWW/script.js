document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  // otwieranie / zamykanie
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  // zamykanie po kliknięciu w link
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });
});
