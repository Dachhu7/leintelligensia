document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.stat-number');
  if (!counters.length) return;

  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent;
        const suffix = text.replace(/[\d]/g, '').trim();
        const target = parseInt(text.replace(/[^0-9]/g, ''), 10);
        let current = 0;
        const increment = Math.ceil(target / 60);
        
        const updateCounter = () => {
          current += increment;
          if (current >= target) {
            el.textContent = target + (suffix ? ' ' + suffix : '');
            counterObserver.unobserve(el);
            return;
          }
          el.textContent = current + (suffix ? ' ' + suffix : '');
          requestAnimationFrame(updateCounter);
        };

        updateCounter();
      }
    });
  }, observerOptions);

  counters.forEach(counter => counterObserver.observe(counter));
});
