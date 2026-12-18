const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);
revealEls.forEach((el) => io.observe(el));

(function () {
  if (
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  document.querySelectorAll(".project-thumb.slideshow").forEach(function (el) {
    var imgs = el.querySelectorAll("img");
    if (imgs.length < 2) return;
    var i = 0;
    var delay = parseInt(el.getAttribute("data-interval"), 10) || 3500;
    var timer = null;
    function next() {
      imgs[i].classList.remove("active");
      i = (i + 1) % imgs.length;
      imgs[i].classList.add("active");
    }
    function start() {
      timer = setInterval(next, delay);
    }
    function stop() {
      clearInterval(timer);
    }
    start();
    el.addEventListener("mouseenter", stop);
    el.addEventListener("mouseleave", start);
  });
})();

(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#primary-nav");
  if (!toggle || !nav) return;

  function closeMenu() {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Ouvrir le menu");
    nav.classList.remove("open");
  }

  toggle.addEventListener("click", function () {
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Ouvrir le menu" : "Fermer le menu",
    );
    nav.classList.toggle("open", !isOpen);
  });

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 800) closeMenu();
  });
})();

(function () {
  var grid = document.querySelector(".project-grid");
  if (!grid) return;

  var priority = [
    "Plateforme de réseautage alumni",
    "TaskFlow, tableau Kanban",
    "TaskFlow API",
  ];

  var cards = Array.from(grid.querySelectorAll(".project-card"));
  var ordered = [];

  priority.forEach(function (title) {
    var card = cards.find(function (item) {
      var heading = item.querySelector("h3");
      return heading && heading.textContent.trim() === title;
    });
    if (card) {
      ordered.push(card);
    }
  });

  cards.forEach(function (card) {
    if (ordered.indexOf(card) === -1) ordered.push(card);
  });

  ordered.forEach(function (card) {
    grid.appendChild(card);
  });
})();
