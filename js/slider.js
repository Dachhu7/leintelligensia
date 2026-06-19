document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.testimonial-track');
  if (!track) return;

  const slides = track.querySelectorAll('.testimonial-card');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  let currentIndex = 0;
  let autoplayInterval;

  function updateSlide() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  function goToNext() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlide();
  }

  function goToPrev() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlide();
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayInterval = setInterval(goToNext, 5000);
  }

  function stopAutoplay() {
    if (autoplayInterval) clearInterval(autoplayInterval);
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { goToNext(); startAutoplay(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { goToPrev(); startAutoplay(); });

  const sliderContainer = document.querySelector('.testimonial-slider');
  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoplay);
    sliderContainer.addEventListener('mouseleave', startAutoplay);
  }

  startAutoplay();
});
