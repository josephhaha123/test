/* js/main.js */
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const header = document.getElementById('header');

  // Toggle mobile menu
  if(hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Header scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
      header.style.padding = '5px 0';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
      header.style.padding = '0';
    }
  });
});
