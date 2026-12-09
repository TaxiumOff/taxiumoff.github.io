/* Interactions du site public : langue, thème, menu, filtres, formulaire, admin. */

const root = document.documentElement;

/* ---------- Traductions ---------- */

const translations = {
  fr: {
    "skip": "Aller au contenu",
    "brand.homeAria": "Retour à l’accueil",
    "nav.label": "Navigation principale",
    "nav.major": "Projets majeurs",
    "nav.about": "À propos",
    "nav.personal": "Projets personnels",
    "nav.contact": "Contact",
    "lang.label": "Langue du site",
    "theme.toLight": "Activer le thème clair",
    "theme.toDark": "Activer le thème sombre",
    "menu.open": "Ouvrir le menu",
    "menu.close": "Fermer le menu",
    "social.profiles": "Mes profils",
    "social.githubAria": "GitHub (nouvel onglet)",
    "social.xAria": "X (nouvel onglet)",
    "page.subtitle": "Jeux vidéo & cybersécurité",

    "home.eyebrow": "Étudiant · jeux vidéo & cybersécurité",
    "home.lead": "Je développe des jeux vidéo et j’explore la cybersécurité. Ce portfolio rassemble les projets que j’ai menés, avec leur contexte et leur code.",
    "home.viewMajor": "Voir les projets majeurs",
    "home.contact": "Me contacter",
    "home.visualAria": "Aperçu d’un éditeur de code",
    "home.caption": "— Un portfolio en évolution, au fil des projets",
    "home.majorEyebrow": "01 / Projets majeurs",
    "home.majorTitle": "Projets majeurs",
    "home.majorIntro": "Une sélection de réalisations abouties, présentées une par une avec leur contexte, leurs choix techniques et un lien vers le dépôt public.",
    "home.majorEmpty": "Les projets majeurs seront présentés ici, avec une fiche complète et un lien vers leur code.",
    "home.aboutEyebrow": "02 / À propos",
    "home.aboutTitle": "Profil",
    "home.profileLabel": "Mon profil",
    "home.aboutIntro": "Je m’appelle {name}. Je suis en classe de première générale et je développe mes compétences en programmation, avec un intérêt particulier pour le développement de jeux vidéo et la cybersécurité.",
    "home.aboutNoteTitle": "À propos de moi",
    "home.aboutNote": `Je suis passionné par la technologie et l’informatique depuis ma plus tendre enfance. J’aime relever des défis techniques et apprendre de nouvelles compétences.
                Mon objectif est de créer des projets innovants et de contribuer à la communauté du développement de jeux vidéo et de la cybersécurité.
                Je suis fasciné par la manière dont les jeux vidéo peuvent raconter des histoires et offrir des expériences immersives, et je m’efforce de combiner créativité et technique dans mes projets.
                Comme par exemple la licence <em>The Legend of Zelda</em> <span class="triforce" role="img" aria-label="Triforce" title="Triforce"><span aria-hidden="true">▲</span><span aria-hidden="true">▲</span><span aria-hidden="true">▲</span></span> qui a bercé mon enfance et qui m’a donné envie de créer mes propres jeux vidéo.`,
    "home.workLabel": "Ce que je travaille",
    "home.workText": "Python, les bases de l’algorithmique, la création de jeux et la sécurité informatique.",
    "home.tag.algo": "Algorithmique",
    "home.personalEyebrow": "03 / Projets personnels",
    "home.personalTitle": "Projets personnels",
    "home.personalIntro": "Expérimentations et exercices courts, classés par domaine et par langage.",
    "filter.groupAria": "Filtrer les projets personnels",
    "filter.category": "Catégorie",
    "filter.language": "Langage",
    "filter.all": "Tous",
    "category.jeux-video": "Jeux vidéo",
    "category.cybersecurite": "Cybersécurité",
    "home.personalEmpty": "Aucun projet personnel pour le moment. Les expérimentations seront listées ici.",

    "contact.eyebrow": "04 / Contact",
    "contact.title": "Échangeons sur votre projet",
    "contact.intro": "Une question, une opportunité ou une collaboration ? Vous pouvez me contacter directement.",
    "contact.emailLabel": "Par e-mail",
    "contact.emailText": "Le plus simple reste l’e-mail. Vous pouvez aussi me retrouver sur GitHub et sur X.",
    "contact.emailLink": "M’écrire",
    "contact.formLabel": "Écrivez-moi un message",
    "contact.formTitle": "Un projet en tête ?",
    "contact.nameLabel": "Votre nom",
    "contact.namePlaceholder": "Camille Dupont",
    "contact.emailFieldLabel": "Votre e-mail",
    "contact.emailPlaceholder": "camille@exemple.com",
    "contact.subjectLabel": "Sujet",
    "contact.subjectPlaceholder": "Une proposition de collaboration",
    "contact.messageLabel": "Votre message",
    "contact.messagePlaceholder": "Bonjour, j’aimerais échanger au sujet de…",
    "contact.submit": "Composer le message",
    "form.defaultSubject": "Nouveau message",
    "form.opened": "Votre application e-mail s’ouvre avec le message pré-rempli.",
    "footer.top": "Retour en haut ↑",
    "footer.backPortfolio": "Retour au portfolio ↑",

    "code.readonly": "lecture seule",
    "card.open": "Ouvrir la fiche de {name}",
    "card.demo": "Démo ↗",
    "card.exe": "Exécutable ↓",

    "project.personal": "Projet personnel",
    "project.major": "Projet majeur",
    "project.back": "← Retour au portfolio",
    "project.repo": "Voir le dépôt GitHub ↗",
    "project.zip": "Télécharger le ZIP ↓",
    "project.demo": "Voir la démo ↗",
    "project.exe": "Télécharger l’exécutable ↓",
    "project.noLinks": "Aucun lien ajouté pour le moment.",
    "project.reportEyebrow": "Rapport",
    "project.reportTitle": "À propos du projet",
    "project.codeEyebrow": "Aperçu du code",
    "project.codeLink": "Voir le fichier sur GitHub ↗",
    "project.codeReadonly": "lecture seule",
    "project.lines": "{count} lignes · UTF-8",
  },
  en: {
    "skip": "Skip to content",
    "brand.homeAria": "Back to home",
    "nav.label": "Main navigation",
    "nav.major": "Major projects",
    "nav.about": "About",
    "nav.personal": "Personal projects",
    "nav.contact": "Contact",
    "lang.label": "Site language",
    "theme.toLight": "Switch to light theme",
    "theme.toDark": "Switch to dark theme",
    "menu.open": "Open menu",
    "menu.close": "Close menu",
    "social.profiles": "My profiles",
    "social.githubAria": "GitHub (new tab)",
    "social.xAria": "X (new tab)",
    "page.subtitle": "Video games & cybersecurity",

    "home.eyebrow": "Student · video games & cybersecurity",
    "home.lead": "I develop video games and explore cybersecurity. This portfolio brings together the projects I have worked on, with their context and code.",
    "home.viewMajor": "View major projects",
    "home.contact": "Contact me",
    "home.visualAria": "Code editor preview",
    "home.caption": "— A portfolio evolving with each project",
    "home.majorEyebrow": "01 / Major projects",
    "home.majorTitle": "Major projects",
    "home.majorIntro": "A selection of completed work, presented one by one with its context, technical choices and a link to the public repository.",
    "home.majorEmpty": "Major projects will be presented here, each with a full page and a link to its code.",
    "home.aboutEyebrow": "02 / About",
    "home.aboutTitle": "Profile",
    "home.profileLabel": "My profile",
    "home.aboutIntro": "My name is {name}. I am in my first year of the French general baccalaureate and I am developing my programming skills, with a particular interest in video game development and cybersecurity.",
    "home.aboutNoteTitle": "About me",
    "home.aboutNote": `I have been passionate about technology and computing since early childhood. I enjoy tackling technical challenges and learning new skills.
                My goal is to create innovative projects and contribute to the video game development and cybersecurity communities.
                I am fascinated by the way video games can tell stories and offer immersive experiences, and I strive to combine creativity and technique in my projects.
                For example, the <em>The Legend of Zelda</em> series <span class="triforce" role="img" aria-label="Triforce" title="Triforce"><span aria-hidden="true">▲</span><span aria-hidden="true">▲</span><span aria-hidden="true">▲</span></span> shaped my childhood and inspired me to create my own video games.`,
    "home.workLabel": "What I work on",
    "home.workText": "Python, algorithm fundamentals, game development and computer security.",
    "home.tag.algo": "Algorithms",
    "home.personalEyebrow": "03 / Personal projects",
    "home.personalTitle": "Personal projects",
    "home.personalIntro": "Short experiments and exercises, sorted by field and language.",
    "filter.groupAria": "Filter personal projects",
    "filter.category": "Category",
    "filter.language": "Language",
    "filter.all": "All",
    "category.jeux-video": "Video games",
    "category.cybersecurite": "Cybersecurity",
    "home.personalEmpty": "No personal projects yet. Experiments will be listed here.",

    "contact.eyebrow": "04 / Contact",
    "contact.title": "Let’s discuss your project",
    "contact.intro": "A question, an opportunity or a collaboration? You can contact me directly.",
    "contact.emailLabel": "By email",
    "contact.emailText": "Email is the simplest way. You can also find me on GitHub and X.",
    "contact.emailLink": "Email me",
    "contact.formLabel": "Write me a message",
    "contact.formTitle": "Have a project in mind?",
    "contact.nameLabel": "Your name",
    "contact.namePlaceholder": "Camille Dupont",
    "contact.emailFieldLabel": "Your email",
    "contact.emailPlaceholder": "camille@example.com",
    "contact.subjectLabel": "Subject",
    "contact.subjectPlaceholder": "A collaboration proposal",
    "contact.messageLabel": "Your message",
    "contact.messagePlaceholder": "Hello, I would like to talk about…",
    "contact.submit": "Compose message",
    "form.defaultSubject": "New message",
    "form.opened": "Your email app is opening with the message pre-filled.",
    "footer.top": "Back to top ↑",
    "footer.backPortfolio": "Back to portfolio ↑",

    "code.readonly": "read-only",
    "card.open": "Open the {name} project page",
    "card.demo": "Demo ↗",
    "card.exe": "Executable ↓",

    "project.personal": "Personal project",
    "project.major": "Major project",
    "project.back": "← Back to portfolio",
    "project.repo": "View GitHub repository ↗",
    "project.zip": "Download ZIP ↓",
    "project.demo": "View demo ↗",
    "project.exe": "Download executable ↓",
    "project.noLinks": "No links added yet.",
    "project.reportEyebrow": "Report",
    "project.reportTitle": "About the project",
    "project.codeEyebrow": "Code preview",
    "project.codeLink": "View file on GitHub ↗",
    "project.codeReadonly": "read-only",
    "project.lines": "{count} lines · UTF-8",
  },
};

const languageButtons = document.querySelectorAll("[data-language]");
const storedLanguage = localStorage.getItem("portfolio-language");
let currentLanguage = storedLanguage === "en" ? "en" : "fr";

function t(key, fallback = "") {
  const value = translations[currentLanguage]?.[key];
  return typeof value === "string" ? value : fallback;
}

function applyLanguage(language, options = {}) {
  currentLanguage = language === "en" ? "en" : "fr";
  root.setAttribute("lang", currentLanguage);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = t(element.dataset.i18n);
    if (!value) return;
    if (element.hasAttribute("data-i18n-preserve-email") && element.textContent.includes("@")) return;
    const count = element.dataset.i18nCount;
    element.textContent = count ? value.replace("{count}", count) : value;
  });

  document.querySelectorAll("[data-i18n-brand]").forEach((element) => {
    const value = t(element.dataset.i18nBrand);
    if (!value) return;
    const name = document.querySelector(".brand__name")?.textContent.trim() || "";
    element.textContent = value.replace("{name}", name);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((element) => {
    const value = t(element.dataset.i18nHtml);
    if (value) element.innerHTML = value;
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    const value = t(element.dataset.i18nPlaceholder);
    if (value) element.placeholder = value;
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    let value = t(element.dataset.i18nAriaLabel);
    if (!value) return;
    value = value.replace("{name}", element.dataset.i18nName || "");
    element.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-i18n-title-suffix]").forEach((element) => {
    const value = t(element.dataset.i18nTitleSuffix);
    const separator = " — ";
    if (!value || !element.textContent.includes(separator)) return;
    const [prefix] = element.textContent.split(separator);
    element.textContent = `${prefix}${separator}${value}`;
  });

  languageButtons.forEach((button) => {
    const active = button.dataset.language === currentLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  syncThemeButton();
  syncMenuState();

  if (options.persist) {
    localStorage.setItem("portfolio-language", currentLanguage);
  }
}

/* Thème */
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light" || savedTheme === "dark") {
  root.dataset.theme = savedTheme;
}

function syncThemeButton() {
  if (!themeToggle) return;
  const isLight = root.dataset.theme === "light";
  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute("aria-label", t(isLight ? "theme.toDark" : "theme.toLight"));
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    localStorage.setItem("portfolio-theme", next);
    syncThemeButton();
  });
}

/* Menu mobile */
const menuToggle = document.querySelector("#menu-toggle");
const nav = document.querySelector("#navigation");

function syncMenuState() {
  if (!nav || !menuToggle) return;
  const open = nav.classList.contains("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", t(open ? "menu.close" : "menu.open"));
}

function closeMenu() {
  if (!nav || !menuToggle) return;
  nav.classList.remove("is-open");
  syncMenuState();
}

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
    syncMenuState();
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

/* Sélecteur de langue */
languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language, { persist: true });
  });
});

applyLanguage(currentLanguage);

/* Apparitions */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && revealItems.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* Filtres : uniquement les projets personnels */
const personalGrid = document.querySelector("#projects-personal-grid");
const personalEmpty = document.querySelector("#projects-empty");
const majorGrid = document.querySelector("#projects-major-grid");
const majorEmpty = document.querySelector("#projects-big-empty");
let activeCategory = "all";
let activeLanguage = "all";

function applyFilters() {
  if (!personalGrid) return;
  let visible = 0;

  personalGrid.querySelectorAll("article").forEach((card) => {
    const categoryOk = activeCategory === "all" || card.dataset.category === activeCategory;
    const languageOk = activeLanguage === "all" || card.dataset.language === activeLanguage;
    const show = categoryOk && languageOk;
    card.hidden = !show;
    if (show) visible += 1;
  });

  if (personalEmpty) personalEmpty.hidden = visible > 0;
}

function bindFilterGroup(selector, key, setActive) {
  const buttons = document.querySelectorAll(selector);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset[key];
      buttons.forEach((item) => {
        const isActive = item.dataset[key] === value;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      setActive(value);
      applyFilters();
    });
  });
}

bindFilterGroup("[data-category-filter]", "categoryFilter", (value) => { activeCategory = value; });
bindFilterGroup("[data-language-filter]", "languageFilter", (value) => { activeLanguage = value; });
applyFilters();

if (majorGrid && majorEmpty) {
  majorEmpty.hidden = majorGrid.querySelectorAll("article").length > 0;
}

/* Formulaire de contact : ouvre l'application e-mail. */
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const contactEmail = "ilianmaanan.pro@gmail.com";

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`[Portfolio] ${data.get("subject") || t("form.defaultSubject")}`);
    const body = encodeURIComponent(`${data.get("name")} (${data.get("email")}) :\n\n${data.get("message")}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    if (formStatus) formStatus.textContent = t("form.opened");
  });
}

/* Année du pied de page */
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
