// Mobile menu toggle and accessible attributes
const menuBtn = document.getElementById('menuBtn');
const navMenu = document.getElementById('navMenu');

menuBtn.addEventListener('click', () => {
  const expanded = menuBtn.classList.toggle('open');
  navMenu.classList.toggle('show');
  // update ARIA
  menuBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
});

// Close mobile menu when clicking outside (small devices)
document.addEventListener('click', (e) => {
  const isClickInside = e.composedPath().includes(navMenu) || e.composedPath().includes(menuBtn);
  if (!isClickInside && navMenu.classList.contains('show') && window.innerWidth < 768) {
    navMenu.classList.remove('show');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    // if link points to an element on the same page
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // when clicking nav item on mobile close menu
      if (window.innerWidth < 768) {
        navMenu.classList.remove('show');
        menuBtn.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    }
  });
});

// Set footer year
document.getElementById('year').textContent = new Date().getFullYear();