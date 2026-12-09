const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav_link");

// Associe chaque lien de la nav à la section qu'il cible
const navSections = Array.from(navLinks)
  .map((link) => {
    const targetId = link.getAttribute("href").replace("#", "");
    return { link, section: document.getElementById(targetId) };
  })
  .filter((item) => item.section);

window.addEventListener("scroll", () => {
  let scrollValue =
    (window.scrollY + window.innerHeight) / document.body.offsetHeight;

  if (window.innerWidth < 700) {
    // Si la largeur de l'écran est inférieure à 700px, masquer la barre
    nav.style.visibility = "hidden";
    nav.style.opacity = "0";
  } else {
    // Sinon, masquer la barre tout en haut et tout en bas de la page
    if (scrollValue < 0.05 || scrollValue > 0.99) {
      nav.style.visibility = "hidden";
      nav.style.opacity = "0";
    } else {
      nav.style.visibility = "visible";
      nav.style.opacity = "1";
    }
  }

  // La section active est la dernière dont le haut a été dépassé
  // par le milieu de l'écran : robuste même si des sections sont
  // ajoutées, retirées ou changent de longueur.
  const viewportMiddle = window.scrollY + window.innerHeight / 2;
  let activeItem = navSections[0];

  navSections.forEach((item) => {
    if (item.section.offsetTop <= viewportMiddle) {
      activeItem = item;
    }
  });

  navLinks.forEach((link) => link.classList.remove("activeLink"));
  if (activeItem) {
    activeItem.link.classList.add("activeLink");
  }
});

/*=============== SERVICES MODAL ===============*/
// Chaque carte ouvre sa propre fenêtre : bouton flèche ou image pour ouvrir ;
// croix, clic sur le fond ou touche Échap pour fermer.
(function () {
  const cards = document.querySelectorAll(".part_container .conainer");
  let openModal = null;

  function open(modal) {
    openModal = modal;
    modal.classList.add("active-modal");
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".pm_close");
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function close() {
    if (!openModal) return;
    openModal.classList.remove("active-modal");
    openModal = null;
    document.body.style.overflow = "";
  }

  cards.forEach((card) => {
    const modal = card.querySelector(".services__modal");
    if (!modal) return;
    const openers = card.querySelectorAll(".part_right, .services_img");
    openers.forEach((el) => el.addEventListener("click", () => open(modal)));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    modal.querySelectorAll(".services__modal-close").forEach((c) => c.addEventListener("click", close));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
})();

/*=============== PROJECTS TABS ===============*/
const projTabs = document.querySelectorAll(".proj_tab");
const projGrid = document.querySelector(".part_container");
const projDocs = document.querySelector(".docs_container");
const projCards = document.querySelectorAll(".part_container .conainer");

function showProjectTab(filter) {
  projTabs.forEach((tab) => {
    const active = tab.dataset.filter === filter;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", active ? "true" : "false");
  });
  const isStage = filter === "stage";
  projGrid.classList.toggle("is-hidden", isStage);
  projDocs.classList.toggle("is-hidden", !isStage);
  projCards.forEach((card) => {
    card.classList.toggle("is-hidden", card.dataset.category !== filter);
  });
}

if (projTabs.length && projGrid && projDocs) {
  projTabs.forEach((tab) => {
    const filter = tab.dataset.filter;
    const total =
      filter === "stage"
        ? projDocs.querySelectorAll(".doc_row").length
        : document.querySelectorAll(
            '.part_container .conainer[data-category="' + filter + '"]'
          ).length;
    tab.querySelector(".proj_count").textContent = total;
    tab.addEventListener("click", () => showProjectTab(filter));
  });
  showProjectTab("perso");
}
