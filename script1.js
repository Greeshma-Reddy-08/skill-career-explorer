// Career Platform Loaded
console.log("Career Platform Loaded");

document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.getElementById("skillCarousel");
  const scrollAmount = 260; // match card width + gap

  window.scrollCarouselRight = function () {
    carousel.scrollBy({
      left: scrollAmount,
      behavior: "smooth"
    });
  };

  window.scrollCarouselLeft = function () {
    carousel.scrollBy({
      left: -scrollAmount,
      behavior: "smooth"
    });
  };
});
