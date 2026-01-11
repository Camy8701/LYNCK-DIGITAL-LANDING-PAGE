import './style.css'

// Scroll to form function
window.scrollToForm = function() {
  const form = document.getElementById('booking-form');
  if (form) {
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Intersection Observer for scroll animations
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe sections with animation potential
  const animatedElements = document.querySelectorAll('.problem-item, .feature-card, .faq-item, .proof-item');

  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  setupScrollAnimations();

  // Add smooth parallax effect to hero cards
  const heroVisual = document.querySelector('.hero-visual');
  if (heroVisual) {
    window.addEventListener('mousemove', (e) => {
      const { clientX, clientY } = e;
      const x = (clientX / window.innerWidth - 0.5) * 20;
      const y = (clientY / window.innerHeight - 0.5) * 20;

      const cards = heroVisual.querySelectorAll('.visual-card');
      cards.forEach((card, index) => {
        const depth = (index + 1) * 0.3;
        card.style.transform = `
          ${card.style.transform.split('translate')[0]}
          translate(${x * depth}px, ${y * depth}px)
        `;
      });
    });
  }

  // Log ready message
  console.log('🚀 LYNCK Studio DFY Landing Page loaded successfully');
});
