/* ==========================================================================
   contact.js — Validation du formulaire de contact et envoi par mailto:
   Aucun serveur, aucune base de données, aucun stockage local.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Configuration
     ------------------------------------------------------------------------ */
  const DESTINATAIRE = "saadaoui.elyess.dev@gmail.com";
  const MAX_MESSAGE = 600;
  const MIN_MESSAGE = 20;

  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusBox = document.querySelector("[data-contact-status]");
  const counter = document.querySelector("[data-counter]");
  const submitButton = document.querySelector("[data-contact-submit]");
  const contenuBouton = submitButton ? submitButton.innerHTML : "";

  const champs = {
    nom: form.querySelector("#nom"),
    email: form.querySelector("#email"),
    sujet: form.querySelector("#sujet"),
    message: form.querySelector("#message"),
    consentement: form.querySelector("#consentement")
  };

  const messages = {
    nom: {
      vide: "Merci d'indiquer votre nom.",
      court: "Votre nom doit contenir au moins 2 caractères.",
      long: "Votre nom ne doit pas dépasser 60 caractères."
    },
    email: {
      vide: "Merci d'indiquer votre adresse e-mail.",
      invalide: "Cette adresse e-mail ne semble pas valide. Exemple : nom@domaine.fr.",
      long: "L'adresse e-mail ne doit pas dépasser 120 caractères."
    },
    sujet: {
      vide: "Merci de préciser un sujet.",
      court: "Le sujet doit contenir au moins 3 caractères.",
      long: "Le sujet ne doit pas dépasser 80 caractères."
    },
    message: {
      vide: "Merci d'écrire un message.",
      court: "Encore un effort : votre message doit contenir au moins 20 caractères.",
      long: "Votre message ne doit pas dépasser 600 caractères."
    },
    consentement: {
      vide: "Merci de cocher cette case pour continuer."
    }
  };

  /* Conserve le texte d'origine de chaque message d'erreur : il sera rétabli
     si l'utilisateur corrige puis se trompe à nouveau. */
  Object.keys(champs).forEach(function (id) {
    const champ = champs[id];
    const zoneErreur = document.querySelector('[data-error-for="' + id + '"]');
    if (zoneErreur) {
      zoneErreur.dataset.messageDefaut = zoneErreur.textContent.trim();
    }
    if (champ) {
      champ.dataset.touche = "false";
    }
  });

  /* ------------------------------------------------------------------------
     2. Validation champ par champ
     ------------------------------------------------------------------------ */
  function valeurDe(champ) {
    return champ.type === "checkbox" ? champ.checked : champ.value.trim();
  }

  function longueur(champ) {
    return champ.value.trim().length;
  }

  /* Retourne le message d'erreur, ou une chaîne vide si le champ est valide. */
  function verifier(id) {
    const champ = champs[id];
    if (!champ) return "";

    const valeur = valeurDe(champ);

    switch (id) {
      case "nom":
        if (!valeur) return messages.nom.vide;
        if (longueur(champ) < 2) return messages.nom.court;
        if (longueur(champ) > 60) return messages.nom.long;
        return "";

      case "email":
        if (!valeur) return messages.email.vide;
        if (valeur.length > 120) return messages.email.long;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valeur)) {
          return messages.email.invalide;
        }
        return "";

      case "sujet":
        if (!valeur) return messages.sujet.vide;
        if (longueur(champ) < 3) return messages.sujet.court;
        if (longueur(champ) > 80) return messages.sujet.long;
        return "";

      case "message":
        if (!valeur) return messages.message.vide;
        if (longueur(champ) < MIN_MESSAGE) return messages.message.court;
        if (valeur.length > MAX_MESSAGE) return messages.message.long;
        return "";

      case "consentement":
        return valeur ? "" : messages.consentement.vide;

      default:
        return "";
    }
  }

  function afficherErreur(id, message) {
    const champ = champs[id];
    if (!champ) return;

    const zoneErreur = document.querySelector('[data-error-for="' + id + '"]');
    const groupe = champ.closest(".form-group");
    const estInvalide = message !== "";

    if (groupe) {
      groupe.classList.toggle("is-invalid", estInvalide);
    }
    if (zoneErreur) {
      zoneErreur.textContent = estInvalide ? message : zoneErreur.dataset.messageDefaut || "";
      zoneErreur.classList.toggle("is-visible", estInvalide);
    }

    if (estInvalide) {
      champ.setAttribute("aria-invalid", "true");
    } else {
      champ.removeAttribute("aria-invalid");
    }
  }

  /* Si le champ a déjà été touché (ou le formulaire déjà soumis), la
     validation se fait en direct pour un retour immédiat. */
  let formulaireSoumis = false;

  function verifierEnDirect(champ) {
    const id = champ.id;
    if (!Object.prototype.hasOwnProperty.call(champs, id)) return;

    if (!formulaireSoumis && champ.dataset.touche !== "true") return;
    afficherErreur(id, verifier(id));
  }

  /* ------------------------------------------------------------------------
     3. Compteur de caractères
     ------------------------------------------------------------------------ */
  function mettreAJourCompteur() {
    if (!counter || !champs.message) return;

    const nombre = champs.message.value.length;
    counter.textContent = nombre + " / " + MAX_MESSAGE + " caractères";
    counter.classList.toggle("is-near-limit", nombre >= MAX_MESSAGE - 60);
  }

  /* ------------------------------------------------------------------------
     4. Message d'état global
     ------------------------------------------------------------------------ */
  function afficherStatut(type, html) {
    if (!statusBox) return;

    statusBox.className = "alert alert--" + type;
    statusBox.setAttribute("role", type === "error" ? "alert" : "status");
    statusBox.innerHTML = html;
    statusBox.hidden = false;
  }

  function masquerStatut() {
    if (!statusBox) return;
    statusBox.hidden = true;
    statusBox.innerHTML = "";
  }

  function messageErreurGlobal(nombre) {
    return (
      "<strong>Votre message n'a pas pu être envoyé.</strong>" +
      " " +
      (nombre > 1
        ? nombre + " champs doivent être corrigés"
        : "Un champ doit être corrigé") +
      " : les indications en rouge vous expliquent quoi modifier."
    );
  }

  /* ------------------------------------------------------------------------
     5. Construction du lien mailto:
     ------------------------------------------------------------------------ */
  function construireLienMailto() {
    const nom = champs.nom.value.trim();
    const email = champs.email.value.trim();
    const sujet = champs.sujet.value.trim().replace(/[\r\n]+/g, " ");
    const message = champs.message.value.trim();

    const sujetComplet = "Site personnel — " + sujet;
    const corps =
      "Bonjour Ilyes,\r\n\r\n" +
      message +
      "\r\n\r\n—\r\n" +
      "Nom : " + nom + "\r\n" +
      "E-mail : " + email + "\r\n\r\n" +
      "Message envoyé depuis le formulaire de contact du site.";

    return (
      "mailto:" +
      DESTINATAIRE +
      "?subject=" +
      encodeURIComponent(sujetComplet) +
      "&body=" +
      encodeURIComponent(corps)
    );
  }

  function ouvrirMessagerie(lien) {
    const ancre = document.createElement("a");
    ancre.href = lien;
    ancre.style.display = "none";
    document.body.appendChild(ancre);
    ancre.click();
    ancre.remove();
  }

  /* ------------------------------------------------------------------------
     6. Soumission
     ------------------------------------------------------------------------ */
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    formulaireSoumis = true;

    const invalides = [];
    Object.keys(champs).forEach(function (id) {
      const message = verifier(id);
      afficherErreur(id, message);
      if (message) invalides.push(id);
    });

    if (invalides.length > 0) {
      masquerStatut();
      afficherStatut("error", messageErreurGlobal(invalides.length));

      const premierChamp = champs[invalides[0]];
      if (premierChamp) {
        premierChamp.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
          block: "center"
        });
        premierChamp.focus({ preventScroll: true });
      }
      return;
    }

    const lien = construireLienMailto();

    afficherStatut(
      "success",
      "<strong>Votre message est prêt !</strong>" +
        " Votre logiciel de messagerie devrait s'ouvrir avec le message pré-rempli." +
        " S'il ne s'ouvre pas, <a href=\"" +
        lien +
        "\">ouvrez-le manuellement</a> ou écrivez directement à" +
        ' <a href="mailto:' +
        DESTINATAIRE +
        '">' +
        DESTINATAIRE +
        "</a>."
    );

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Messagerie ouverte…";
    }

    ouvrirMessagerie(lien);

    /* Le bouton reste bloqué un court instant pour éviter les doubles envois,
       puis redevient actif : l'utilisateur peut corriger son message. */
    window.setTimeout(function () {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.innerHTML = contenuBouton;
      }
    }, 2500);
  });

  /* ------------------------------------------------------------------------
     7. Retour en direct et compteur
     ------------------------------------------------------------------------ */
  form.addEventListener("input", function (event) {
    const champ = event.target;

    if (champ.id === "message") {
      mettreAJourCompteur();
    }

    if (champ.type === "checkbox") return;
    verifierEnDirect(champ);
  });

  form.addEventListener("change", function (event) {
    if (event.target.type === "checkbox") {
      event.target.dataset.touche = "true";
      afficherErreur(event.target.id, verifier(event.target.id));
    }
  });

  form.addEventListener(
    "focusout",
    function (event) {
      const champ = event.target;
      if (!champ.id || !Object.prototype.hasOwnProperty.call(champs, champ.id)) return;
      if (champ.type === "checkbox") return;

      champ.dataset.touche = "true";
      afficherErreur(champ.id, verifier(champ.id));
    },
    true
  );

  /* La touche Échap referme le message d'état sans effacer la saisie. */
  form.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && statusBox && !statusBox.hidden) {
      masquerStatut();
    }
  });

  /* ------------------------------------------------------------------------
     8. Démarrage
     ------------------------------------------------------------------------ */
  mettreAJourCompteur();
})();
