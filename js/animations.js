/* js/animations.js */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Intersection Observer for fade-in/slide-in elements
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Apply to all animated elements
  const animatedElements = document.querySelectorAll('.fade-in-up, .slide-in');
  animatedElements.forEach(el => observer.observe(el));

  // 2. Count-up animation for stats
  const countUpElements = document.querySelectorAll('.count-up');
  
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateCountUp(entry.target, target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  countUpElements.forEach(el => countObserver.observe(el));

  function animateCountUp(element, target) {
    let current = 0;
    const duration = 2000; // ms
    const stepTime = Math.max(10, Math.floor(duration / target)); // Max 100fps
    
    // For large targets, increase step increment
    const increment = Math.max(1, Math.ceil(target / (duration / 16)));
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target + (element.hasAttribute('data-plus') ? '+' : '');
        clearInterval(timer);
      } else {
        element.textContent = current;
      }
    }, 16); // ~60fps
  }
});
