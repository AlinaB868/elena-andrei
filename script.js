document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", () => {
  const articleFilters = document.querySelectorAll(".category-filter");
  const articleCards = document.querySelectorAll(".article-card");

  if (!articleFilters.length || !articleCards.length) {
    return;
  }

  articleFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
      const selectedCategory = filter.dataset.filter;

      articleFilters.forEach((button) => {
        button.classList.remove("active");
      });

      filter.classList.add("active");

      articleCards.forEach((card) => {
        const cardCategory = card.dataset.category;

        if (selectedCategory === "toate" || cardCategory === selectedCategory) {
          card.classList.remove("is-hidden");
          card.classList.add("is-visible");
        } else {
          card.classList.remove("is-visible");
          card.classList.add("is-hidden");
        }
      });
    });
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const workshopButtons = document.querySelectorAll("[data-workshop-filter]");

  const workshopGroups = document.querySelectorAll("[data-workshop-group]");

  const title = document.querySelector("#workshop-list-title");
  const description = document.querySelector("#workshop-list-description");

  if (!workshopButtons.length || !workshopGroups.length) {
    return;
  }

  const workshopContent = {
    parinti: {
      title: "Pentru părinți",
      description:
        "Întâlniri în jurul unor teme care apar frecvent în relația dintre părinte și copil.",
    },

    adolescenti: {
      title: "Pentru copii și adolescenți · 10–18 ani",
      description:
        "Ateliere adaptate vârstei, în jurul emoțiilor, relațiilor, imaginii de sine și comunicării.",
    },
  };

  workshopButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.workshopFilter;

      workshopButtons.forEach((item) => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      workshopGroups.forEach((group) => {
        group.hidden = group.dataset.workshopGroup !== filter;
      });

      if (workshopContent[filter]) {
        title.textContent = workshopContent[filter].title;
        description.textContent = workshopContent[filter].description;
      }
    });
  });
});

/* =========================================
   MOBILE MENU — keyboard accessible
========================================= */
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNavigation = document.querySelector("#site-navigation");
  if (!menuToggle || !siteNavigation) return;

  // The navigation must follow the hamburger in DOM order so that Tab
  // reaches its links after the button on small screens.
  menuToggle.insertAdjacentElement("afterend", siteNavigation);

  const closeMenu = (restoreFocus = false) => {
    const wasOpen = siteNavigation.classList.contains("is-open");
    siteNavigation.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Deschide meniul");
    if (restoreFocus && wasOpen) menuToggle.focus();
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNavigation.classList.toggle("is-open");
    menuToggle.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Închide meniul" : "Deschide meniul");
  });

  siteNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => closeMenu());
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNavigation.classList.contains("is-open")) {
      event.preventDefault();
      closeMenu(true);
    }
  });

  // Prevent an open mobile menu from lingering when switching to desktop.
  window.matchMedia("(min-width: 801px)").addEventListener("change", (event) => {
    if (event.matches) closeMenu();
  });
});


/* Apariție la scroll (Acasă). Fără JS sau cu "reduced motion", conținutul rămâne vizibil. */
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(".v10-reveal");
  if (!items.length) return;
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => observer.observe(el));
});



/* ANC-01: reveal the service targeted by a direct fragment link. */
document.addEventListener("DOMContentLoaded", () => {
  const revealService = () => {
    const id = window.location.hash.slice(1);
    if (!["individuala", "cuplu-familie", "copii", "parentala"].includes(id)) return;
    const target = document.getElementById(id);
    if (!target) return;
    const service = target.closest("details.editorial-service");
    if (service) service.open = true;
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  };
  revealService();
  window.addEventListener("hashchange", revealService);
});
