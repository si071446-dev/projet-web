/* ==========================================================================
   main.js — Comportements communs à toutes les pages
   Aucune dépendance : JavaScript ES6+ natif.
   Chargé dans le <head> pour appliquer le thème avant le premier rendu.
   ========================================================================== */
(function () {
  "use strict";

  const root = document.documentElement;
  const THEME_KEY = "si-theme";
  const reduceMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Le CSS n'active le tiroir mobile et les animations que si JS est présent. */
  root.classList.add("js");

  /* ------------------------------------------------------------------------
     1. Thème clair / sombre — appliqué immédiatement (pas de clignotement)
     ------------------------------------------------------------------------ */
  function readStoredTheme() {
    try {
      const value = localStorage.getItem(THEME_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      /* Mode navigation privée : le choix reste valable pour la session. */
    }
  }

  const storedTheme = readStoredTheme();
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = storedTheme || (systemPrefersDark ? "dark" : "light");
  root.dataset.theme = initialTheme;

  /* ------------------------------------------------------------------------
     2. Initialisation après le chargement du DOM
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initNavigation();
    initScrollUi();
    initReveal();
    initProgressBars();
    initBackToTop();
    initYear();
    initTypewriter();
    initLightbox();
    initEventFilters();
  });

  /* ------------------------------------------------------------------------
     3. Bouton de thème
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const toggle = document.querySelector(".theme-toggle");
    const status = document.createElement("p");
    status.className = "visually-hidden";
    status.setAttribute("role", "status");
    document.body.appendChild(status);

    function syncUi(theme, announce) {
      const isDark = theme === "dark";
      root.dataset.theme = theme;
      if (toggle) {
        toggle.setAttribute("aria-pressed", String(isDark));
        toggle.setAttribute("aria-label", isDark ? "Activer le thème clair" : "Activer le thème sombre");
      }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute("content", isDark ? "#121026" : "#7c6cf0");
      }
      if (announce) {
        status.textContent = isDark ? "Thème sombre activé." : "Thème clair activé.";
      }
    }

    syncUi(root.dataset.theme, false);

    if (toggle) {
      toggle.addEventListener("click", function () {
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        storeTheme(next);
        syncUi(next, true);
      });
    }

    /* Suit le réglage du système tant que l'utilisateur n'a pas choisi. */
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = function (event) {
      if (!readStoredTheme()) {
        syncUi(event.matches ? "dark" : "light", false);
      }
    };
    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", onSystemChange);
    }
  }

  /* ------------------------------------------------------------------------
     4. Menu burger accessible
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const burger = document.querySelector(".burger");
    const nav = document.querySelector(".nav");
    if (!burger || !nav) return;

    const desktopQuery = window.matchMedia("(min-width: 1120px)");
    let lastFocused = null;

    function isOpen() {
      return nav.classList.contains("open");
    }

    function getFocusable() {
      const items = [burger];
      nav.querySelectorAll("a[href]").forEach(function (link) {
        items.push(link);
      });
      const theme = document.querySelector(".theme-toggle");
      if (theme) items.push(theme);
      return items.filter(function (el) {
        return el.offsetParent !== null;
      });
    }

    function openMenu() {
      lastFocused = document.activeElement;
      nav.classList.add("open");
      burger.setAttribute("aria-expanded", "true");
      burger.setAttribute("aria-label", "Fermer le menu");
      document.body.classList.add("nav-open");
      const firstLink = nav.querySelector("a[href]");
      if (firstLink) firstLink.focus();
    }

    function closeMenu(returnFocus) {
      if (!isOpen()) return;
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Ouvrir le menu");
      document.body.classList.remove("nav-open");
      if (returnFocus) {
        const target =
          lastFocused && lastFocused !== document.body && document.contains(lastFocused)
            ? lastFocused
            : burger;
        target.focus();
      }
    }

    burger.addEventListener("click", function () {
      if (isOpen()) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });

    /* Clic à l'extérieur du panneau. */
    document.addEventListener("click", function (event) {
      if (!isOpen()) return;
      if (nav.contains(event.target) || burger.contains(event.target)) return;
      closeMenu(false);
    });

    /* Fermeture avec Échap + piège de focus dans le panneau. */
    document.addEventListener("keydown", function (event) {
      if (!isOpen()) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }

      if (event.key !== "Tab") return;
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    /* Fermeture après sélection d'un lien. */
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu(false);
    });

    /* Passage en affichage horizontal : on nettoie l'état du tiroir. */
    function handleDesktopChange(event) {
      if (event.matches) closeMenu(false);
    }
    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleDesktopChange);
    }
  }

  /* ------------------------------------------------------------------------
     5. Défilement : ombre de l'en-tête, barre de progression, bouton haut
     ------------------------------------------------------------------------ */
  let scrollTicking = false;

  function updateScrollUi() {
    const scrollTop = window.scrollY || window.pageYOffset;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(scrollTop / max, 1) : 0;

    const header = document.querySelector(".site-header");
    if (header) header.classList.toggle("is-scrolled", scrollTop > 8);

    const progress = document.querySelector("[data-scroll-progress]");
    if (progress) progress.style.width = (ratio * 100).toFixed(2) + "%";

    const backToTop = document.querySelector(".back-to-top");
    if (backToTop) backToTop.classList.toggle("is-visible", scrollTop > 420);

    scrollTicking = false;
  }

  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(updateScrollUi);
  }

  function initScrollUi() {
    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", requestScrollUpdate);
    updateScrollUi();
  }

  /* ------------------------------------------------------------------------
     6. Apparition douce des blocs au défilement
     ------------------------------------------------------------------------ */
  function initReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!elements.length) return;

    if (!("IntersectionObserver" in window)) {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     7. Barres de compétences animées
     ------------------------------------------------------------------------ */
  function initProgressBars() {
    const bars = document.querySelectorAll(".progress");
    if (!bars.length) return;

    if (!("IntersectionObserver" in window)) {
      bars.forEach(function (bar) {
        bar.classList.add("in-view");
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.35 }
    );

    bars.forEach(function (bar) {
      observer.observe(bar);
    });
  }

  /* ------------------------------------------------------------------------
     8. Bouton « Retour en haut »
     ------------------------------------------------------------------------ */
  function initBackToTop() {
    if (document.querySelector(".back-to-top")) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "back-to-top";
    button.setAttribute("aria-label", "Revenir en haut de la page");
    button.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';

    button.addEventListener("click", function () {
      const reduce = reduceMotionQuery.matches;
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });

    document.body.appendChild(button);
    updateScrollUi();
  }

  /* ------------------------------------------------------------------------
     9. Année dynamique dans le pied de page
     ------------------------------------------------------------------------ */
  function initYear() {
    const year = String(new Date().getFullYear());
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = year;
    });
  }

  /* ------------------------------------------------------------------------
     10. Effet machine à écrire (page d'accueil uniquement)
     ------------------------------------------------------------------------ */
  function initTypewriter() {
    const el = document.querySelector("[data-typewriter]");
    if (!el) return;

    const words = (el.dataset.words || el.textContent || "").split("|").map(function (word) {
      return word.trim();
    }).filter(Boolean);

    if (!words.length) return;

    if (reduceMotionQuery.matches) {
      el.textContent = words[0];
      return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timer = null;

    function tick() {
      const word = words[wordIndex];

      if (!deleting) {
        charIndex += 1;
        el.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1900);
          return;
        }
      } else {
        charIndex -= 1;
        el.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }

      const pause = deleting ? 38 : 72;
      timer = window.setTimeout(tick, charIndex === 0 && !deleting ? 350 : pause);
    }

    /* Ne pas animer lorsque l'onglet est masqué. */
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        window.clearTimeout(timer);
      } else {
        window.clearTimeout(timer);
        timer = window.setTimeout(tick, 400);
      }
    });

    timer = window.setTimeout(tick, 700);
  }

  /* ------------------------------------------------------------------------
     11. Lightbox native (<dialog>) pour les images de la galerie et diplômes
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const triggers = document.querySelectorAll("[data-lightbox]");
    if (!triggers.length || typeof HTMLDialogElement === "undefined") return;

    let lastTrigger = null;

    const dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Aperçu de l'image");
    dialog.innerHTML =
      '<div class="lightbox-inner">' +
      '<button class="lightbox-close" type="button" aria-label="Fermer l\'aperçu">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"/></svg>' +
      "</button>" +
      '<img alt="" width="800" height="600">' +
      '<p class="lightbox-caption"></p>' +
      "</div>";

    const image = dialog.querySelector("img");
    const caption = dialog.querySelector(".lightbox-caption");
    const closeButton = dialog.querySelector(".lightbox-close");

    document.body.appendChild(dialog);

    function open(trigger) {
      lastTrigger = trigger;
      const source = trigger.getAttribute("data-src");
      const text = trigger.getAttribute("data-caption") || "";
      if (!source) return;
      image.src = source;
      image.alt = text;
      caption.textContent = text;
      dialog.showModal();
      closeButton.focus();
    }

    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        open(trigger);
      });
    });

    closeButton.addEventListener("click", function () {
      dialog.close();
    });

    /* Clic sur le fond sombre = fermeture. */
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", function () {
      image.removeAttribute("src");
      if (lastTrigger) lastTrigger.focus();
    });
  }

  /* ------------------------------------------------------------------------
     12. Filtres de la page Événements
     ------------------------------------------------------------------------ */
  function initEventFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    const grid = document.querySelector("[data-event-grid]");
    if (!buttons.length || !grid) return;

    const cards = Array.prototype.slice.call(grid.querySelectorAll("[data-category]"));
    const count = document.querySelector("[data-filter-count]");
    const empty = document.querySelector("[data-empty]");

    function applyFilter(filter) {
      let visible = 0;

      cards.forEach(function (card) {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
        if (match) visible += 1;
      });

      buttons.forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
      });

      if (count) {
        count.textContent = visible + (visible > 1 ? " événements affichés" : " événement affiché");
      }
      if (empty) empty.hidden = visible !== 0;
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        applyFilter(button.dataset.filter || "all");
      });
    });
  }
})();
