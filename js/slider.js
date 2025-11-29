let index = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(n) {
  slides.forEach((slide, i) => {
    slide.style.opacity = "0";
  });
  slides[n].style.opacity = "1";
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

// Auto Slide
setInterval(nextSlide, 5000);

// Init first slide
showSlide(index);
