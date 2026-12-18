let htmlElement = document.querySelector("html");
let navLinks = document.querySelectorAll(".nav-links a");
let pageSections = document.querySelectorAll("section[id]");

function setActiveNavLink() {
  let scrollPosition = window.scrollY + 120;
  let currentSectionId = "";

  for (let i = 0; i < pageSections.length; i++) {
    if (pageSections[i].offsetTop <= scrollPosition) {
      currentSectionId = pageSections[i].id;
    }
  }

  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].classList.remove("active");
    let linkTarget = navLinks[i].getAttribute("href");
    if (linkTarget === "#" + currentSectionId) {
      navLinks[i].classList.add("active");
    }
  }
}

window.addEventListener("scroll", setActiveNavLink);
setActiveNavLink();

let themeToggleButton = document.getElementById("theme-toggle-button");
let isDark = true;

function applyTheme(themeName) {
  if (themeName === "dark") {
    isDark = true;
    htmlElement.classList.add("dark");
    themeToggleButton.setAttribute("aria-pressed", "true");
  } else {
    isDark = false;
    htmlElement.classList.remove("dark");
    themeToggleButton.setAttribute("aria-pressed", "false");
  }
  localStorage.setItem("portfolioTheme", themeName);
}

function toggleTheme() {
  if (isDark === true) {
    applyTheme("light");
  } else {
    applyTheme("dark");
  }
}

themeToggleButton.addEventListener("click", toggleTheme);

let savedTheme = localStorage.getItem("portfolioTheme");
if (savedTheme === "light") {
  applyTheme("light");
} else {
  applyTheme("dark");
}

let filterButtons = document.querySelectorAll(".portfolio-filter");
let portfolioItems = document.querySelectorAll(".portfolio-item");

function setFilterButtonState(button, isActive) {
  if (isActive === true) {
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    button.classList.add("bg-linear-to-r");
    button.classList.add("from-primary");
    button.classList.add("to-secondary");
    button.classList.add("text-white");
    button.classList.add("hover:shadow-lg");
    button.classList.add("hover:shadow-primary/50");
    button.classList.remove("bg-white");
    button.classList.remove("dark:bg-slate-800");
    button.classList.remove("text-slate-600");
    button.classList.remove("dark:text-slate-300");
    button.classList.remove("hover:bg-slate-100");
    button.classList.remove("dark:hover:bg-slate-700");
    button.classList.remove("border");
    button.classList.remove("border-slate-300");
    button.classList.remove("dark:border-slate-700");
  } else {
    button.classList.remove("active");
    button.setAttribute("aria-pressed", "false");
    button.classList.remove("bg-linear-to-r");
    button.classList.remove("from-primary");
    button.classList.remove("to-secondary");
    button.classList.remove("text-white");
    button.classList.remove("hover:shadow-lg");
    button.classList.remove("hover:shadow-primary/50");
    button.classList.add("bg-white");
    button.classList.add("dark:bg-slate-800");
    button.classList.add("text-slate-600");
    button.classList.add("dark:text-slate-300");
    button.classList.add("hover:bg-slate-100");
    button.classList.add("dark:hover:bg-slate-700");
    button.classList.add("border");
    button.classList.add("border-slate-300");
    button.classList.add("dark:border-slate-700");
  }
}

function filterPortfolio(filterValue) {
  for (let i = 0; i < portfolioItems.length; i++) {
    let itemCategory = portfolioItems[i].getAttribute("data-category");
    if (filterValue === "all" || itemCategory === filterValue) {
      portfolioItems[i].classList.remove("hidden");
    } else {
      portfolioItems[i].classList.add("hidden");
    }
  }
}

function activateFilter(selectedButton) {
  for (let i = 0; i < filterButtons.length; i++) {
    if (filterButtons[i] === selectedButton) {
      setFilterButtonState(filterButtons[i], true);
    } else {
      setFilterButtonState(filterButtons[i], false);
    }
  }
  let filterValue = selectedButton.getAttribute("data-filter");
  filterPortfolio(filterValue);
}

for (let i = 0; i < filterButtons.length; i++) {
  filterButtons[i].addEventListener("click", function () {
    activateFilter(filterButtons[i]);
  });
}

let carouselTrack = document.getElementById("testimonials-carousel");
let carouselIndicators = document.querySelectorAll(".carousel-indicator");
let nextTestimonialButton = document.getElementById("next-testimonial");
let prevTestimonialButton = document.getElementById("prev-testimonial");
let carouselIndex = 0;

function lastCarouselIndex() {
  return carouselIndicators.length - 1;
}

function paintCarouselIndicators() {
  for (let i = 0; i < carouselIndicators.length; i++) {
    carouselIndicators[i].classList.remove("bg-accent");
    carouselIndicators[i].classList.add("bg-slate-400");
    if (i === carouselIndex) {
      carouselIndicators[i].classList.remove("bg-slate-400");
      carouselIndicators[i].classList.add("bg-accent");
    }
  }
}

function moveCarousel() {
  carouselTrack.setAttribute(
    "style",
    "transform: translateX(calc(var(--carousel-step) * " + carouselIndex + "))"
  );
  paintCarouselIndicators();
}

function showNextTestimonial() {
  if (carouselIndex < lastCarouselIndex()) {
    carouselIndex = carouselIndex + 1;
  } else {
    carouselIndex = 0;
  }
  moveCarousel();
}

function showPrevTestimonial() {
  if (carouselIndex > 0) {
    carouselIndex = carouselIndex - 1;
  } else {
    carouselIndex = lastCarouselIndex();
  }
  moveCarousel();
}

nextTestimonialButton.addEventListener("click", showNextTestimonial);
prevTestimonialButton.addEventListener("click", showPrevTestimonial);

for (let i = 0; i < carouselIndicators.length; i++) {
  carouselIndicators[i].addEventListener("click", function () {
    carouselIndex = i;
    moveCarousel();
  });
}

moveCarousel();

let settingsToggleButton = document.getElementById("settings-toggle");
let settingsSidebar = document.getElementById("settings-sidebar");
let closeSettingsButton = document.getElementById("close-settings");
let fontOptions = document.querySelectorAll(".font-option");
let colorsGrid = document.getElementById("theme-colors-grid");
let resetSettingsButton = document.getElementById("reset-settings");

function openSettingsSidebar() {
  settingsSidebar.classList.remove("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "false");
  settingsToggleButton.setAttribute("aria-expanded", "true");
}

function closeSettingsSidebar() {
  settingsSidebar.classList.add("translate-x-full");
  settingsSidebar.setAttribute("aria-hidden", "true");
  settingsToggleButton.setAttribute("aria-expanded", "false");
}

settingsToggleButton.addEventListener("click", openSettingsSidebar);
closeSettingsButton.addEventListener("click", closeSettingsSidebar);

// ---- fonts ----
function applyFont(fontName) {
  document.body.classList.remove("font-alexandria");
  document.body.classList.remove("font-tajawal");
  document.body.classList.remove("font-cairo");
  document.body.classList.add("font-" + fontName);

  for (let i = 0; i < fontOptions.length; i++) {
    let optionFont = fontOptions[i].getAttribute("data-font");
    if (optionFont === fontName) {
      fontOptions[i].classList.add("active");
      fontOptions[i].setAttribute("aria-checked", "true");
    } else {
      fontOptions[i].classList.remove("active");
      fontOptions[i].setAttribute("aria-checked", "false");
    }
  }
  localStorage.setItem("portfolioFont", fontName);
}

for (let i = 0; i < fontOptions.length; i++) {
  fontOptions[i].addEventListener("click", function () {
    let fontName = fontOptions[i].getAttribute("data-font");
    applyFont(fontName);
  });
}

// ---- colors ----
let themeColors = [
  { name: "بنفسجي", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
  { name: "أزرق", primary: "#0ea5e9", secondary: "#2563eb", accent: "#38bdf8" },
  { name: "أخضر", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
  { name: "برتقالي", primary: "#f97316", secondary: "#ea580c", accent: "#fb923c" },
  { name: "وردي", primary: "#ec4899", secondary: "#db2777", accent: "#f472b6" },
  { name: "أحمر", primary: "#ef4444", secondary: "#dc2626", accent: "#f87171" },
  { name: "سماوي", primary: "#06b6d4", secondary: "#0891b2", accent: "#22d3ee" },
  { name: "رمادي", primary: "#64748b", secondary: "#475569", accent: "#94a3b8" }
];

function renderColorSwatches() {
  let cartona = ``;
  for (let i = 0; i < themeColors.length; i++) {
    cartona += `<button
      class="color-option w-full h-10 rounded-lg border-2 border-white dark:border-slate-700 shadow-md cursor-pointer transition-transform duration-300 hover:scale-110"
      data-color-index="${i}"
      aria-label="${themeColors[i].name}"
      style="background: linear-gradient(135deg, ${themeColors[i].primary}, ${themeColors[i].accent})"
      type="button"
    ></button>`;
  }
  colorsGrid.innerHTML = cartona;

  let colorButtons = colorsGrid.querySelectorAll(".color-option");
  for (let i = 0; i < colorButtons.length; i++) {
    colorButtons[i].addEventListener("click", function () {
      let colorIndex = colorButtons[i].getAttribute("data-color-index");
      applyColor(colorIndex);
    });
  }
}

function applyColor(colorIndex) {
  let color = themeColors[colorIndex];
  htmlElement.setAttribute(
    "style",
    "--color-primary: " + color.primary + "; --color-secondary: " + color.secondary + "; --color-accent: " + color.accent
  );
  localStorage.setItem("portfolioColor", colorIndex);
}

renderColorSwatches();

let savedFont = localStorage.getItem("portfolioFont");
if (savedFont !== null && savedFont !== "none") {
  applyFont(savedFont);
}

let savedColor = localStorage.getItem("portfolioColor");
if (savedColor !== null && savedColor !== "none") {
  applyColor(savedColor);
}

function resetSettings() {
  applyTheme("dark");
  applyFont("tajawal");
  htmlElement.setAttribute("style", "");
  localStorage.setItem("portfolioFont", "none");
  localStorage.setItem("portfolioColor", "none");
  closeSettingsSidebar();
}

resetSettingsButton.addEventListener("click", resetSettings);

let backToTopLink = document.getElementById("scroll-to-top");

function handleBackToTopLink() {
  if (window.scrollY > 400) {
    backToTopLink.classList.remove("opacity-0");
    backToTopLink.classList.remove("invisible");
  } else {
    backToTopLink.classList.add("opacity-0");
    backToTopLink.classList.add("invisible");
  }
}

window.addEventListener("scroll", handleBackToTopLink);
handleBackToTopLink();
