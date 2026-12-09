const swiper = new Swiper(".slider-wrapper", {
  loop: true,
  grabCursor: true,
  //   spaceBetween: 30,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    755: {
      slidesPerView: 2,
    },
    1104: {
      slidesPerView: 3,
    },
  },
});

// Veille : dossier Claude Design (index typographique + scène)
(function () {
  const root = document.getElementById("vx");
  if (!root) return;
  const tabs = [...root.querySelectorAll(".vx_tab")];
  const panels = [...root.querySelectorAll(".vx_panel")];
  const bar = root.querySelector(".vx_bar span");
  const stage = root.querySelector(".vx_stage");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = 0;
  let timer = null;
  let auto = !reduce;

  function show(i) {
    current = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => {
      t.classList.toggle("is-active", k === current);
      t.setAttribute("aria-selected", k === current ? "true" : "false");
    });
    panels.forEach((p, k) => p.classList.toggle("is-active", k === current));
    bar.classList.remove("run");
    void bar.offsetWidth;
    if (auto) bar.classList.add("run");
    clearTimeout(timer);
    if (auto) timer = setTimeout(() => show(current + 1), 7000);
  }
  function stop() {
    auto = false;
    clearTimeout(timer);
    bar.classList.remove("run");
    bar.style.width = "0";
  }
  tabs.forEach((t, k) => {
    t.addEventListener("click", () => { stop(); show(k); });
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); stop(); show(current + 1); tabs[current].focus(); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); stop(); show(current - 1); tabs[current].focus(); }
    });
  });
  stage.addEventListener("mousemove", (e) => {
    const r = stage.getBoundingClientRect();
    stage.style.setProperty("--mx", e.clientX - r.left + "px");
    stage.style.setProperty("--my", e.clientY - r.top + "px");
  });
  show(0);
})();
