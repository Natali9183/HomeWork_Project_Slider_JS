const slides = [...document.querySelectorAll(".slide")];
const dots = [...document.querySelectorAll(".dot")];
const tabs = [...document.querySelectorAll(".slider__tab")];
const previousButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === currentSlide;
    slide.classList.toggle("active", isActive);
    slide.setAttribute("aria-hidden", String(!isActive));
  });

  dots.forEach((dot, dotIndex) =>
    dot.classList.toggle("active", dotIndex === currentSlide),
  );
  tabs.forEach((tab, tabIndex) =>
    tab.classList.toggle("active", tabIndex === currentSlide),
  );
}

previousButton.addEventListener("click", () => showSlide(currentSlide - 1));
nextButton.addEventListener("click", () => showSlide(currentSlide + 1));

dots.forEach((dot, index) =>
  dot.addEventListener("click", () => showSlide(index)),
);
tabs.forEach((tab, index) =>
  tab.addEventListener("click", () => showSlide(index)),
);

document.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
  if (event.key === "ArrowRight") showSlide(currentSlide + 1);
});
