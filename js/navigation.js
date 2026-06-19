function initDropdowns() {
  document.querySelectorAll('.nav-links li').forEach(li => {
    const link = li.children[0];
    const dropdown = li.querySelector(':scope > .dropdown');
    if (dropdown && link && link.tagName === 'A' && window.innerWidth <= 991) {
      link.addEventListener('click', function handler(e) {
        if (link.getAttribute('href') === '#') {
          e.preventDefault();
          li.classList.toggle('open');
        } else {
          closeMobileNav(document.querySelector('.hamburger'), document.querySelector('.nav-links'), document.querySelector('.nav-overlay'));
        }
      });
    }
  });
}

function closeMobileNav(hamburger, navLinks, overlay) {
  if (!hamburger || !navLinks) return;
  hamburger.classList.remove('active');
  navLinks.classList.remove('active');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const overlay = document.querySelector('.nav-overlay');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('active');
      if (overlay) overlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    if (overlay) {
      overlay.addEventListener('click', () => closeMobileNav(hamburger, navLinks, overlay));
    }

    navLinks.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;
      if (link.closest('li')?.querySelector(':scope > .dropdown')) return;
      closeMobileNav(hamburger, navLinks, overlay);
    });
  }

  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  initDropdowns();

  window.addEventListener('resize', () => {
    if (window.innerWidth > 991) {
      if (hamburger && navLinks) closeMobileNav(hamburger, navLinks, overlay);
    }
  });

  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && currentPath.includes(href) && href !== '#') {
      link.classList.add('active');
    }
  });
});
