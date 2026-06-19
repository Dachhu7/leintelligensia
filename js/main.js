document.addEventListener('DOMContentLoaded', () => {
  const searchToggle = document.querySelector('.search-toggle');
  const searchModal = document.getElementById('searchModal');
  const searchClose = document.querySelector('.search-close');
  const searchInput = searchModal?.querySelector('input');

  if (searchToggle && searchModal) {
    searchToggle.addEventListener('click', (e) => {
      e.preventDefault();
      searchModal.classList.add('active');
      if (searchInput) setTimeout(() => searchInput.focus(), 100);
    });

    if (searchClose) {
      searchClose.addEventListener('click', () => {
        searchModal.classList.remove('active');
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') searchModal.classList.remove('active');
    });
  }

  const currentYearElements = document.querySelectorAll('.current-year');
  const year = new Date().getFullYear();
  currentYearElements.forEach(el => el.textContent = year);
});
