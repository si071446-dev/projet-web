# Site personnel — Saadaoui Ilyes

> **Contenu de démonstration.** Toutes les informations personnelles de ce site
> (nom, âge, coordonnées, établissement, stages, projets, témoignage, statistiques)
> sont **fictives**. Elles servent uniquement à illustrer un exercice de création
> de site. Remplacez-les par vos propres informations avant toute publication.

Site personnel statique de dix pages, réalisé **sans framework, sans bibliothèque
et sans ressource externe** : uniquement HTML5, CSS3 et JavaScript natif. Le site
fonctionne hors ligne, simplement en ouvrant `index.html` dans un navigateur.

---

## 1. Aperçu

- **10 pages** reliées par une navigation commune.
- **Design pastel** : dégradés doux, cartes arrondies, effet de verre sur l'en-tête.
- **Thème clair / sombre** avec mémorisation du choix dans `localStorage`.
- **Responsive** du petit mobile au grand écran, sans défilement horizontal.
- **Accessibilité** : lien d'évitement, repères ARIA, navigation clavier, focus
  visible, contrastes contrôlés, respect de `prefers-reduced-motion`.
- **Interactions** : quiz de 12 questions, formulaire de contact avec validation,
  filtres d'événements, galerie avec lightbox, barres de progression animées.
- **Aucune dépendance** : pas de CDN, pas de polices distantes, pas d'images
  externes. Les polices sont celles du système ; les illustrations sont des SVG
  locaux.

---

## 2. Ouvrir le site

### Méthode la plus simple

1. Téléchargez ou décompressez le dossier `site-personnel/`.
2. Ouvrez le fichier `index.html` dans un navigateur récent.

Tous les liens sont relatifs : le site fonctionne depuis un dossier local, une clé
USB ou un hébergement statique. En mode `file://`, certains navigateurs limitent
`localStorage` ; le thème fonctionne alors pour la session, mais le choix peut ne
pas être mémorisé après fermeture. C'est sans impact sur le reste du site.

### Avec un petit serveur local (facultatif)

Pour tester dans des conditions proches d'un hébergement réel :

```bash
# Python 3
python -m http.server 8000
```

Puis ouvrir <http://localhost:8000>.

---

## 3. Arborescence

```text
site-personnel/
├── index.html                  Accueil
├── parcours.html               Parcours académique
├── competences.html            Compétences
├── experiences.html            Stages et expériences
├── evenements.html             Événements et formations
├── matieres.html               Matières, TP et projets
├── passions.html               Passions, sports et qualités
├── quiz.html                   Quiz interactif
├── contact.html                Formulaire de contact
├── temoignage.html             Témoignage sur l'ISIM
│
├── css/
│   ├── base.css                Variables, thèmes, remise à zéro, typographie
│   ├── layout.css              En-tête, navigation, pied de page, structures
│   ├── components.css          Boutons, cartes, formulaires, timeline, lightbox…
│   └── pages.css               Styles propres à chaque page
│
├── js/
│   ├── main.js                 Thème, menu, défilement, révélations, lightbox…
│   ├── quiz.js                 Données, génération et correction du quiz
│   └── contact.js              Validation du formulaire et envoi par mailto:
│
├── img/
│   ├── profil.svg              Portrait illustré (démonstration)
│   ├── diplomes/               illustrations de diplômes
│   ├── evenements/             6 illustrations d'événements
│   ├── passions/               6 illustrations de passions
│   └── icons/favicon.svg       Favicon
│
└── README.md
```

---

## 4. Les dix pages

| Fichier | Rôle | Points forts |
|---|---|---|
| `index.html` | Accueil | Hero, portrait, statistiques, raccourcis, appel à l'action |
| `parcours.html` | Formation | Chronologie, diplômes, objectifs, informations en bref |
| `competences.html` | Compétences | Langages, frameworks, outils, bases de données, niveaux |
| `experiences.html` | Expériences | Deux stages, un engagement associatif, missions détaillées |
| `evenements.html` | Événements | Six cartes filtrables par catégorie, compteur dynamique |
| `matieres.html` | Matières et projets | Six semestres, matières, six projets présentés |
| `passions.html` | Passions | Photographie, lecture, randonnée, yoga, musique, pâtisserie |
| `quiz.html` | Quiz | 12 questions, progression, score, correction expliquée, reset |
| `contact.html` | Contact | Formulaire validé, compteur de caractères, envoi `mailto:` |
| `temoignage.html` | Témoignage | Citation longue, six points forts, conseils aux futurs étudiants |

Chaque page possède un seul `<h1>`, une description `<meta name="description">`,
un lien de navigation marqué `aria-current="page"` et le même en-tête / pied de page.

---

## 5. Fonctionnalités JavaScript

- **Thème clair / sombre** : appliqué dans `<head>` par `main.js` pour éviter un
  clignotement au chargement. Le choix est conservé sous la clé `si-theme`.
- **Menu mobile accessible** : ouverture/fermeture, `aria-expanded`, fermeture
  avec Échap, clic extérieur, piège de focus et retour du focus au bouton.
- **Progression de lecture** : fine barre sous l'en-tête + bouton « retour en haut ».
- **Animations d'apparition** : `IntersectionObserver`, désactivées si
  `prefers-reduced-motion: reduce`.
- **Barres de compétences** : animation à l'entrée dans le viewport.
- **Machine à écrire** : uniquement sur l'accueil, avec arrêt si mouvement réduit.
- **Lightbox** : `<dialog>` natif pour les diplômes et la galerie, fermeture avec
  Échap, clic sur le fond ou bouton, retour du focus au déclencheur.
- **Filtres d'événements** : boutons `aria-pressed`, compteur et état vide.
- **Quiz** : génération des questions, progression, validation, score sur 12,
  correction question par question et réinitialisation.
- **Contact** : validation personnalisée, messages d'erreur, `aria-invalid`,
  compteur de caractères, préparation d'un e-mail et lien de secours.

---

## 6. Accessibilité

Le site a été pensé pour être utilisable au clavier et avec un lecteur d'écran :

- lien d'évitement « Aller au contenu » ;
- structure sémantique : `header`, `nav`, `main`, `section`, `article`, `footer` ;
- un seul `<h1>` par page et hiérarchie de titres cohérente ;
- libellés de formulaires explicites, erreurs associées par `aria-describedby`,
  état `aria-invalid` et focus placé sur le premier champ en erreur ;
- alternatives textuelles sur les images, `alt=""` pour les images décoratives ;
- boutons et liens nommés, y compris les boutons d'agrandissement d'image ;
- focus visible conservé partout ;
- `aria-current="page"` sur le lien actif ;
- respect de `prefers-reduced-motion` et du zoom navigateur ;
- contrastes vérifiés pour le texte et les boutons (objectif WCAG AA).

Les contrôles Lighthouse effectués pendant le développement sur l'accueil, le
contact, le quiz, le parcours et les passions donnent **100 en accessibilité,
100 en bonnes pratiques et 100 en SEO** dans Chrome. Ces scores ne remplacent pas
un test avec de vrais utilisateurs et plusieurs lecteurs d'écran.

---

## 7. Responsive

- Contenu : points de rupture à **600 px**, **900 px** et **1200 px**.
- Navigation : passage en barre horizontale à **1120 px**, car les dix liens ne
  tiennent pas confortablement sur une seule ligne en dessous.
- Aucun défilement horizontal n'a été relevé aux largeurs testées : 375, 800,
  1100 et 1440 px.
- Les images ont des attributs `width` et `height` pour limiter les décalages de
  mise en page.

---

## 8. Personnaliser le site

### 8.1 Identité et coordonnées

Recherchez puis remplacez partout :

- `Saadaoui Ilyes` → votre nom ;
- `saadaoui.elyess.dev@gmail.com` → votre adresse e-mail ;
- `[À REMPLACER : +216 00 000 000]` → votre téléphone, ou supprimez le bloc ;
- `Sfax, Tunisie` → votre ville et votre pays ;
- les liens LinkedIn, GitHub, Facebook et Instagram → vos vrais profils.

L'adresse e-mail apparaît dans les pages HTML, dans le pied de page, dans les liens
`mailto:` **et** dans la constante `DESTINATAIRE` de `js/contact.js`. Pensez à
modifier les deux endroits.

Les liens sociaux pointent vers des profils réels (LinkedIn, GitHub, Facebook,
Instagram). Vérifiez-les et remplacez-les par les vôtres si nécessaire.

### 8.2 Images

La plupart des images sont des **illustrations SVG de démonstration** ; les
diplômes utilisent aussi des photos JPEG fournies pour l'exemple :

- `img/profil.svg` : portrait ;
- `img/diplomes/` : illustrations SVG et photos JPEG des diplômes ;
- `img/evenements/` : six ambiances d'événements ;
- `img/passions/` : six illustrations de passions.

Pour utiliser vos propres photos, remplacez les fichiers en conservant les mêmes
noms, ou modifiez les attributs `src`, `width`, `height` et `alt` dans les pages.
Privilégiez des images légères, au format WebP ou SVG, et gardez un texte
alternatif utile.

### 8.3 Couleurs et thème

Toutes les couleurs, rayons, ombres et espacements sont centralisés dans
`css/base.css`, sous `:root` (thème clair) et `[data-theme="dark"]` (thème sombre).
Modifiez les variables `--primary`, `--secondary`, `--accent`, `--bg`, `--text`,
`--grad-action`, etc. Les autres feuilles utilisent ces variables.

Le bouton de thème se trouve dans l'en-tête de chaque page. Le choix est stocké
dans `localStorage` sous la clé `si-theme`.

### 8.4 Quiz

Les questions sont dans le tableau `questions` de `js/quiz.js` :

```js
{
  id: 1,
  type: "radio",          // ou "checkbox"
  text: "Que signifie le sigle HTML ?",
  options: ["HyperText Markup Language", "…"],
  answer: [0],            // indices des bonnes réponses, à partir de 0
  explanation: "HTML signifie…"
}
```

Pour ajouter ou retirer des questions, pensez à mettre à jour :

- le nombre annoncé dans `quiz.html` (pilule, titre de progression, texte
  d'introduction) ;
- la statistique « 12 questions de quiz » sur `index.html` ;
- la description et le titre de la page dans le gabarit ou directement dans
  `quiz.html`.

La validation exige une réponse à chaque question. Pour les cases à cocher,
toutes les bonnes réponses doivent être cochées et aucune mauvaise ne doit l'être.

### 8.5 Formulaire de contact

`js/contact.js` valide les champs, affiche les messages, met à jour le compteur et
construit un lien `mailto:`. **Aucune donnée n'est envoyée à un serveur et rien
n'est stocké** : le logiciel de messagerie de la personne qui écrit s'ouvre avec
le message pré-rempli.

Pour changer l'adresse de destination :

1. modifiez `DESTINATAIRE` dans `js/contact.js` ;
2. modifiez les liens `mailto:` et le texte affiché dans `contact.html`, ainsi que
   dans l'en-tête et le pied de page (gabarit de construction ou pages générées).

Le formulaire utilise `novalidate` pour laisser JavaScript afficher des messages
personnalisés. Sans JavaScript, un message `noscript` invite à écrire directement
à l'adresse indiquée.

---

## 9. Liste des contenus à remplacer

- [ ] Nom, prénom, âge, initiale du logo.
- [ ] Adresse e-mail et numéro de téléphone.
- [ ] Ville, pays, établissement et dates de formation.
- [ ] Intitulés des diplômes, mentions et établissements.
- [ ] Stages : entreprises, dates, missions, technologies.
- [ ] Engagement associatif et missions.
- [ ] Événements, dates, lieux et descriptions.
- [ ] Matières, projets, statuts et liens de dépôt.
- [ ] Compétences et niveaux affichés.
- [ ] Passions, qualités et galerie d'images.
- [ ] Témoignage, citation et conseils.
- [ ] Statistiques de l'accueil (années, projets, stages, questions).
- [ ] Disponibilité pour un stage et type de stage recherché.
- [ ] Liens sociaux (LinkedIn, GitHub, Facebook, Instagram).
- [ ] Images : portrait, diplômes, événements, passions, favicon.
- [ ] Titres, descriptions `<meta>` et textes de partage `og:`.
- [ ] Mention « Site de démonstration · contenu fictif à personnaliser » dans le
      pied de page, à supprimer après personnalisation.

---

## 10. Technologies

- **HTML5** sémantique, sans composant ni framework.
- **CSS3** : variables personnalisées, Grid, Flexbox, `clamp()`, `color-mix()`,
  transitions, animations, `prefers-reduced-motion`, `@media`.
- **JavaScript ES6+** natif : fonctions fléchées, `const`/`let`, template strings,
  `IntersectionObserver`, `HTMLDialogElement`, `matchMedia`, `localStorage`.
- **Polices système** : aucune requête vers un service de polices.
- **Icônes SVG inline** : aucun sprite ou fichier externe à charger.
- **Encodage UTF-8** pour tous les fichiers texte.

Le site ne nécessite **aucune étape de build**. Les fichiers HTML livrés sont
prêts à être publiés.

---

## 11. Contrôles et compatibilité

Contrôles effectués pendant le développement :

- HTML : un seul `<h1>` par page, identifiants uniques, liens internes valides,
  images avec `alt` et dimensions, formulaires correctement étiquetés.
- CSS : accolades équilibrées, variables cohérentes, aucun débordement horizontal
  aux largeurs 375 / 800 / 1100 / 1440 px.
- JavaScript : `node --check` sur `main.js`, `quiz.js` et `contact.js`, tests des
  parcours quiz (vide, parfait, partiel, reset) et contact (vide, invalide, valide).
- Lighthouse : 100 en accessibilité, bonnes pratiques et SEO sur les pages testées.
- Navigation clavier, thème clair/sombre, filtres, lightbox et menu mobile testés.

Navigateurs visés : versions récentes de **Chrome, Edge, Firefox et Safari**.
`color-mix()` et `HTMLDialogElement` demandent un navigateur moderne ; le site
reste lisible dans les versions plus anciennes, avec quelques effets en moins.
Aucun `User-Agent` spécifique n'est requis.

---

## 12. Déploiement

Le site est entièrement statique. Il suffit d'envoyer le contenu de
`site-personnel/` sur un hébergement.

### GitHub Pages

1. Créez un dépôt et poussez le contenu du dossier.
2. Dans **Settings → Pages**, choisissez la branche et le dossier racine.
3. Le site sera publié à l'adresse `https://votre-compte.github.io/nom-du-depot/`.

Les chemins étant relatifs, le site fonctionne dans un sous-dossier.

### Netlify Drop

1. Ouvrez <https://app.netlify.com/drop>.
2. Glissez le dossier `site-personnel/`.
3. Le site est en ligne immédiatement ; vous pouvez ensuite brancher un domaine.

### Autre hébergement

Fonctionne aussi sur Vercel, Cloudflare Pages, un serveur Apache/Nginx ou tout
hébergement statique. Aucune configuration serveur, base de données ou variable
d'environnement n'est nécessaire.

> Le formulaire n'utilise pas de backend : il ouvre le logiciel de messagerie du
> visiteur. Pour recevoir les messages sans dépendre de `mailto:`, il faudrait
> brancher un service de formulaire ou une petite API, ce qui sort du cadre de ce
> projet 100 % statique.

---

## 13. Limites connues

- Le contenu est fictif et doit être personnalisé.
- Les illustrations SVG ne sont pas des photos réelles.
- Le quiz ne conserve pas les réponses après rechargement de la page.
- Le thème est mémorisé, mais le quiz et le formulaire ne stockent rien.
- L'envoi du formulaire dépend du logiciel de messagerie configuré sur l'appareil.
- Les liens sociaux sont des liens de démonstration vers les pages d'accueil des
  réseaux.
- Le site n'inclut ni backend, ni analytics, ni cookie, ni traceur.

---

## 14. Licence et usage

Projet d'exemple fourni pour un usage pédagogique et personnel. Le contenu
fictif peut être réutilisé comme base, à condition de le remplacer par des
informations réelles ou clairement identifiées comme fictives. Les illustrations
SVG ont été créées pour ce projet.
