// CV.js
document.addEventListener("DOMContentLoaded", () => {
  /* 1. Año actual en el footer */
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* 2. Marcar el link activo del menú según la URL */
  const navLinks = document.querySelectorAll(".navbar .nav-link");
  navLinks.forEach(link => {
    if (link.href === window.location.href) {
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    }
  });

  /* 3. Animación de aparición para elementos con .reveal */
const revealElements = document.querySelectorAll(".reveal, .reveal-down");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback por si el navegador es muy viejo
    revealElements.forEach(el => el.classList.add("visible"));
  }

  /* 4. Animar barras de habilidades en la sección de skills */
  const skillsSection = document.querySelector(".skills-section");

  if (skillsSection && "IntersectionObserver" in window) {
    const bars = skillsSection.querySelectorAll(".skill-bar");

    const skillsObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          bars.forEach(bar => {
            const target = bar.getAttribute("data-target");
            if (target) {
              bar.style.width = target + "%";
              bar.setAttribute("aria-valuenow", target);
            }
          });
          obs.disconnect(); // solo una vez
        }
      });
    }, { threshold: 0.3 });

    skillsObserver.observe(skillsSection);
  } else {
    // Fallback: poner directamente los valores
    const bars = document.querySelectorAll(".skill-bar");
    bars.forEach(bar => {
      const target = bar.getAttribute("data-target");
      if (target) {
        bar.style.width = target + "%";
        bar.setAttribute("aria-valuenow", target);
      }
    });
  }
});
