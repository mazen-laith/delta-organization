const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const header = document.getElementById("siteHeader");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
});

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  revealElements.forEach((el) => observer.observe(el));
} else {
  revealElements.forEach((el) => el.classList.add("reveal-visible"));
}

const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 120;
  let current = "home";
  sections.forEach((s) => {
    if (scrollPos >= s.offsetTop) current = s.id;
  });
  navAnchors.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
  });
});

document.getElementById("year").textContent = new Date().getFullYear(); 

const modal = document.getElementById("workModal");
const openButtons = document.querySelectorAll("[data-modal]");
const modalSlides = modal.querySelectorAll(".slider-slide");
const sliderDots = modal.querySelector(".slider-dots");
let currentSlide = 0;

function updateSlider() {
  modalSlides.forEach((slide, i) => {
    slide.classList.toggle("active", i === currentSlide);
  });
  modal.querySelectorAll(".slider-dot").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });
}

function buildDots() {
  modalSlides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-dot";
    dot.setAttribute("aria-label", `Go to photo ${i + 1}`);
    dot.addEventListener("click", () => {
      currentSlide = i;
      updateSlider();
    });
    sliderDots.appendChild(dot);
  });
}

function openModal() {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

openButtons.forEach((btn) => {
  btn.addEventListener("click", openModal);
});

modal.querySelectorAll("[data-modal-close]").forEach((el) => {
  el.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});

modal.querySelector(".slider-prev").addEventListener("click", () => {
  currentSlide = (currentSlide - 1 + modalSlides.length) % modalSlides.length;
  updateSlider();
});

modal.querySelector(".slider-next").addEventListener("click", () => {
  currentSlide = (currentSlide + 1) % modalSlides.length;
  updateSlider();
});

buildDots();
updateSlider();