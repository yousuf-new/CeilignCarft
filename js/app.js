document.addEventListener("DOMContentLoaded", () => {
  // 1. Update the footer copyright year
  const yearElement = document.querySelector("#year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. Get navigation links and page sections
  const navLinks = document.querySelectorAll("nav a[href^='#']");
  const sections = document.querySelectorAll("main section[id]");

  // 3. Highlight the active navigation link
  function updateActiveLink() {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 150;

      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");

      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  // 4. Close to the top when the logo is clicked
  const logo = document.querySelector(".logo");

  if (logo) {
    logo.addEventListener("click", (event) => {
      const href = logo.getAttribute("href");

      if (href === "#") {
        event.preventDefault();
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      }
    });
  }
});
