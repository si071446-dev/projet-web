/* ==========================================================================
   quiz.js — Quiz interactif sur les bases du Web
   Génère le formulaire, calcule le score et affiche une correction expliquée.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Données du quiz (12 questions)
     ------------------------------------------------------------------------ */
  const questions = [
    {
      id: 1,
      type: "radio",
      text: "Que signifie le sigle HTML ?",
      options: [
        "HyperText Markup Language",
        "High Transfer Markup Language",
        "HyperText Modern Language",
        "Home Tool Markup Language"
      ],
      answer: [0],
      explanation:
        "HTML signifie HyperText Markup Language, littéralement « langage de balisage hypertexte ». Ce n'est pas un langage de programmation : il décrit la structure et le sens du contenu."
    },
    {
      id: 2,
      type: "radio",
      text: "Quelle balise définit le contenu principal et unique d'une page ?",
      options: ["<section>", "<main>", "<article>", "<div>"],
      answer: [1],
      explanation:
        "La balise <main> représente le contenu principal du document. Elle doit être unique par page et ne pas inclure l'en-tête, la navigation ni le pied de page."
    },
    {
      id: 3,
      type: "radio",
      text: "À quoi sert l'attribut alt d'une image ?",
      options: [
        "À définir la couleur de l'image",
        "À fournir un texte alternatif si l'image ne peut pas être affichée",
        "À indiquer l'adresse de l'image",
        "À régler la largeur de l'image"
      ],
      answer: [1],
      explanation:
        "L'attribut alt décrit l'image pour les personnes qui utilisent un lecteur d'écran et s'affiche si l'image ne charge pas. Une image purement décorative doit avoir un alt vide."
    },
    {
      id: 4,
      type: "radio",
      text: "Avec box-sizing: border-box, la largeur d'un élément inclut…",
      options: [
        "Le padding et la bordure",
        "Uniquement le contenu",
        "Les marges extérieures",
        "La position de l'élément"
      ],
      answer: [0],
      explanation:
        "Avec border-box, width englobe le contenu, le padding et la bordure. C'est plus intuitif pour construire des mises en page prévisibles, notamment avec Grid et Flexbox."
    },
    {
      id: 5,
      type: "radio",
      text: "Que cible le sélecteur CSS .carte ?",
      options: [
        "Tous les éléments <carte>",
        "Les éléments dont l'attribut class contient carte",
        "L'élément dont l'id est carte",
        "Les enfants de l'élément carte"
      ],
      answer: [1],
      explanation:
        "Le point désigne une classe : .carte cible tout élément portant class=\"carte\". Le dièse (#) cible un identifiant unique."
    },
    {
      id: 6,
      type: "radio",
      text: "Quelle affirmation décrit correctement une variable déclarée avec const ?",
      options: [
        "Sa valeur peut toujours être réassignée",
        "Elle ne peut pas être réassignée après son initialisation",
        "Elle n'existe que dans une boucle",
        "Elle devient automatiquement globale"
      ],
      answer: [1],
      explanation:
        "Une constante ne peut pas être réassignée. Attention : un objet ou un tableau déclaré avec const reste modifiable dans son contenu, car la référence ne change pas."
    },
    {
      id: 7,
      type: "radio",
      text: "Quelle méthode ajoute un élément à la fin d'un tableau JavaScript ?",
      options: ["push()", "pop()", "shift()", "join()"],
      answer: [0],
      explanation:
        "push() ajoute un ou plusieurs éléments à la fin du tableau. pop() retire le dernier élément, shift() retire le premier et join() transforme le tableau en chaîne."
    },
    {
      id: 8,
      type: "radio",
      text: "Que fait l'opérateur === en JavaScript ?",
      options: [
        "Il compare uniquement les valeurs",
        "Il compare la valeur et le type, sans conversion",
        "Il assigne une valeur",
        "Il concatène deux chaînes"
      ],
      answer: [1],
      explanation:
        "=== est l'égalité stricte : les deux opérandes doivent avoir la même valeur et le même type. L'opérateur == effectue des conversions de type, ce qui réserve parfois des surprises."
    },
    {
      id: 9,
      type: "checkbox",
      text: "Parmi ces balises, lesquelles sont sémantiques en HTML5 ?",
      options: ["<section>", "<article>", "<div>", "<nav>", "<span>"],
      answer: [0, 1, 3],
      explanation:
        "<section>, <article> et <nav> portent un sens structurel. <div> et <span> sont des conteneurs génériques, sans signification particulière pour les navigateurs et les lecteurs d'écran."
    },
    {
      id: 10,
      type: "checkbox",
      text: "Quelles pratiques améliorent l'accessibilité d'un site ?",
      options: [
        "Proposer un texte alternatif pertinent aux images",
        "Associer chaque champ de formulaire à un label",
        "Garantir un contraste suffisant entre le texte et le fond",
        "Permettre une navigation complète au clavier",
        "Supprimer l'indicateur de focus pour alléger le design",
        "Utiliser uniquement la couleur pour signaler une erreur"
      ],
      answer: [0, 1, 2, 3],
      explanation:
        "Les quatre premières pratiques sont essentielles. Supprimer le focus visible ou coder une erreur uniquement par la couleur rend le site inutilisable pour de nombreuses personnes."
    },
    {
      id: 11,
      type: "radio",
      text: "À quoi sert la balise meta name=\"viewport\" ?",
      options: [
        "À bloquer le zoom sur mobile",
        "À adapter la mise en page à la largeur de l'écran sur mobile",
        "À charger le CSS plus rapidement",
        "À définir la langue du document"
      ],
      answer: [1],
      explanation:
        "La balise viewport indique au navigateur mobile d'utiliser la largeur réelle de l'écran pour calculer la mise en page. Elle est indispensable à un site responsive. Bloquer le zoom est au contraire une mauvaise pratique d'accessibilité."
    },
    {
      id: 12,
      type: "radio",
      text: "Vrai ou faux : les données enregistrées dans localStorage sont conservées après la fermeture de l'onglet.",
      options: ["Vrai", "Faux"],
      answer: [0],
      explanation:
        "Vrai. localStorage conserve les données jusqu'à leur suppression explicite. sessionStorage, lui, efface les données à la fermeture de l'onglet ou de la fenêtre."
    }
  ];

  const LETTERS = "ABCDEFGH";

  /* ------------------------------------------------------------------------
     2. Références DOM
     ------------------------------------------------------------------------ */
  const form = document.getElementById("quiz-form");
  if (!form) return;

  const container = form.querySelector("[data-quiz-questions]");
  const resultPanel = document.querySelector("[data-quiz-result]");
  const progressBar = document.querySelector("[data-quiz-progress]");
  const progressText = document.querySelector("[data-quiz-progress-text]");
  const alertBox = document.querySelector("[data-quiz-alert]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let submitted = false;

  /* ------------------------------------------------------------------------
     3. Utilitaires
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function scrollToElement(element) {
    if (!element) return;
    element.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start"
    });
  }

  function selectedIndexes(question) {
    return Array.prototype.slice
      .call(form.querySelectorAll('input[name="q' + question.id + '"]:checked'))
      .map(function (input) {
        return Number(input.value);
      })
      .sort(function (a, b) {
        return a - b;
      });
  }

  function allAnswered() {
    return questions.every(function (question) {
      return selectedIndexes(question).length > 0;
    });
  }

  function answeredCount() {
    return questions.reduce(function (total, question) {
      return total + (selectedIndexes(question).length > 0 ? 1 : 0);
    }, 0);
  }

  /* ------------------------------------------------------------------------
     4. Génération du formulaire
     ------------------------------------------------------------------------ */
  function renderQuestions() {
    container.innerHTML = questions
      .map(function (question, index) {
        const multiple = question.type === "checkbox";
        const hint = multiple
          ? '<p class="q-hint">Plusieurs réponses possibles.</p>'
          : "";
        const options = question.options
          .map(function (option, optionIndex) {
            const id = "q" + question.id + "-" + optionIndex;
            return (
              '<label class="option" for="' + id + '">' +
              '<input type="' + question.type + '" id="' + id + '" name="q' + question.id + '" value="' + optionIndex + '">' +
              '<span class="option-text">' + escapeHtml(option) + "</span>" +
              '<span class="option-flag" aria-hidden="true"></span>' +
              "</label>"
            );
          })
          .join("");

        return (
          '<fieldset class="quiz-question" id="question-' + question.id + '" data-question-id="' + question.id + '">' +
          "<legend>" +
          '<span class="q-num" aria-hidden="true">' + String(index + 1).padStart(2, "0") + "</span>" +
          "<span>" + escapeHtml(question.text) + "</span>" +
          "</legend>" +
          hint +
          '<div class="options">' + options + "</div>" +
          '<p class="explanation"></p>' +
          "</fieldset>"
        );
      })
      .join("");
  }

  function updateProgress() {
    const answered = answeredCount();
    const total = questions.length;
    const percent = (answered / total) * 100;

    if (progressBar) {
      progressBar.style.setProperty("--value", percent + "%");
      progressBar.setAttribute("aria-valuenow", String(answered));
      progressBar.setAttribute("aria-valuemax", String(total));
      progressBar.setAttribute("aria-valuetext", answered + " réponse" + (answered > 1 ? "s" : "") + " sur " + total);
    }
    if (progressText) {
      progressText.textContent = answered + " / " + total + " réponses";
    }
  }

  /* ------------------------------------------------------------------------
     5. Validation et calcul du score
     ------------------------------------------------------------------------ */
  function showAlert(message) {
    if (!alertBox) return;
    alertBox.textContent = message;
    alertBox.hidden = false;
  }

  function hideAlert() {
    if (!alertBox) return;
    alertBox.hidden = true;
    alertBox.textContent = "";
  }

  function findFirstMissing() {
    for (const question of questions) {
      if (selectedIndexes(question).length === 0) {
        return document.getElementById("question-" + question.id);
      }
    }
    return null;
  }

  function markQuestion(question, userAnswers) {
    const fieldset = document.getElementById("question-" + question.id);
    if (!fieldset) return false;

    const expected = question.answer.slice().sort(function (a, b) {
      return a - b;
    });
    const isCorrect =
      userAnswers.length === expected.length &&
      userAnswers.every(function (value, index) {
        return value === expected[index];
      });

    fieldset.classList.add("is-answered");
    fieldset.classList.toggle("is-correct", isCorrect);
    fieldset.classList.toggle("is-wrong", !isCorrect);

    fieldset.querySelectorAll("input").forEach(function (input) {
      const optionIndex = Number(input.value);
      const wrapper = input.closest(".option");
      const flag = wrapper ? wrapper.querySelector(".option-flag") : null;
      const isExpected = expected.indexOf(optionIndex) !== -1;
      const isSelected = userAnswers.indexOf(optionIndex) !== -1;

      if (wrapper) {
        wrapper.classList.toggle("is-correct", isExpected);
        wrapper.classList.toggle("is-wrong", isSelected && !isExpected);
      }
      if (flag && isExpected) flag.textContent = "✓";
      if (flag && isSelected && !isExpected) flag.textContent = "✕";

      input.disabled = true;
    });

    const explanation = fieldset.querySelector(".explanation");
    if (explanation) {
      const correctLetters = question.answer
        .map(function (optionIndex) {
          return LETTERS.charAt(optionIndex);
        })
        .join(", ");
      explanation.innerHTML =
        "<strong>Bonne réponse : " + correctLetters + ".</strong> " + escapeHtml(question.explanation);
    }

    return isCorrect;
  }

  function getAppreciation(percent) {
    if (percent >= 90) {
      return {
        title: "Excellent !",
        badge: "badge--mint",
        label: "Excellent",
        message: "Vous maîtrisez les fondamentaux du Web. La suite logique : explorer les API, les performances et l'accessibilité avancée."
      };
    }
    if (percent >= 70) {
      return {
        title: "Très bien joué !",
        badge: "badge--sky",
        label: "Bien",
        message: "Les bases sont solides. Relisez les explications des questions manquées : il ne reste que quelques détails à consolider."
      };
    }
    if (percent >= 50) {
      return {
        title: "Un bon début",
        badge: "badge--butter",
        label: "À consolider",
        message: "Vous connaissez une partie du sujet. Parcourez le corrigé, testez à nouveau : la pratique reste le meilleur professeur."
      };
    }
    return {
      title: "C'est en forgeant…",
      badge: "badge--pink",
      label: "À retravailler",
      message: "Pas de panique : chaque erreur est une occasion d'apprendre. Lisez les explications, puis recommencez le quiz."
    };
  }

  function showResult(score) {
    if (!resultPanel) return;

    const total = questions.length;
    const percent = Math.round((score / total) * 100);
    const appreciation = getAppreciation(percent);

    resultPanel.innerHTML =
      '<div class="result-head">' +
      '<div class="score-ring" style="--pct:' + percent + '" role="img" aria-label="Score : ' + score + " sur " + total + ", soit " + percent + ' pour cent">' +
      '<span class="score-ring__value">' + score + "/" + total + "<small>bonnes réponses</small></span>" +
      "</div>" +
      '<div class="result-copy">' +
      "<h2>" + appreciation.title + "</h2>" +
      "<p>Vous avez obtenu <strong>" + percent + " %</strong> de bonnes réponses. " + appreciation.message + "</p>" +
      '<p class="result-badge"><span class="badge ' + appreciation.badge + '">' + appreciation.label + "</span></p>" +
      "</div>" +
      "</div>" +
      '<div class="result-actions">' +
      '<button class="btn btn-ghost" type="button" data-quiz-reset>Recommencer le quiz</button>' +
      '<a class="btn btn-ghost" href="#quiz-form">Relire le corrigé</a>' +
      "</div>";

    resultPanel.classList.add("is-visible");
    resultPanel.focus({ preventScroll: true });
    scrollToElement(resultPanel);
  }

  /* ------------------------------------------------------------------------
     6. Soumission
     ------------------------------------------------------------------------ */
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (submitted) return;

    if (!allAnswered()) {
      const missing = findFirstMissing();
      showAlert("Il manque au moins une réponse. Complétez toutes les questions avant de valider — la première question incomplète est mise en évidence.");
      if (missing) {
        missing.classList.add("missing");
        const firstInput = missing.querySelector("input");
        if (firstInput) firstInput.setAttribute("aria-invalid", "true");
        scrollToElement(missing);
        if (firstInput) firstInput.focus({ preventScroll: true });
      }
      return;
    }

    hideAlert();

    let score = 0;
    questions.forEach(function (question) {
      const userAnswers = selectedIndexes(question);
      if (markQuestion(question, userAnswers)) score += 1;
    });

    submitted = true;
    updateProgress();
    showResult(score);
  });

  /* ------------------------------------------------------------------------
     7. Progression et réinitialisation
     ------------------------------------------------------------------------ */
  form.addEventListener("change", function (event) {
    const fieldset = event.target.closest(".quiz-question");
    if (fieldset) {
      fieldset.classList.remove("missing");
      const input = event.target;
      if (input) input.removeAttribute("aria-invalid");
    }

    updateProgress();

    if (alertBox && !alertBox.hidden && allAnswered()) {
      hideAlert();
    }
  });

  function resetQuiz() {
    submitted = false;
    form.reset();
    renderQuestions();
    updateProgress();
    hideAlert();

    if (resultPanel) {
      resultPanel.classList.remove("is-visible");
      resultPanel.innerHTML = "";
    }

    const firstQuestion = document.getElementById("question-1");
    if (firstQuestion) {
      scrollToElement(firstQuestion);
      const firstInput = firstQuestion.querySelector("input");
      if (firstInput) firstInput.focus({ preventScroll: true });
    }
  }

  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-quiz-reset]")) {
      resetQuiz();
    }
  });

  /* ------------------------------------------------------------------------
     8. Démarrage
     ------------------------------------------------------------------------ */
  renderQuestions();
  updateProgress();
})();
