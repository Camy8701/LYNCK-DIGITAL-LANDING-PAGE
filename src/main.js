import './style.css'

// Scroll to form function
window.scrollToForm = function() {
  const form = document.getElementById('booking-form');
  if (form) {
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Number count-up animation
function animateNumber(element, target, duration = 2000) {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      // Handle different formats
      if (target === 7) {
        element.textContent = Math.ceil(current);
      } else if (element.textContent.includes('+')) {
        element.textContent = Math.ceil(current) + '+';
      } else if (element.textContent.includes('€')) {
        element.textContent = '€' + Math.ceil(current) + 'K+';
      }
    }
  }, 16);
}

// Setup number animations
function setupNumberAnimations() {
  const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const text = entry.target.textContent.trim();

        if (text === '7') {
          animateNumber(entry.target, 7);
        } else if (text === '30+') {
          animateNumber(entry.target, 30);
          setTimeout(() => {
            entry.target.textContent = '30+';
          }, 2000);
        } else if (text === '€10K+') {
          animateNumber(entry.target, 10);
          setTimeout(() => {
            entry.target.textContent = '€10K+';
          }, 2000);
        }
      }
    });
  }, observerOptions);

  // Observe stat numbers
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(stat => observer.observe(stat));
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
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  // Observe sections with animation potential
  const animatedElements = document.querySelectorAll('.problem-item, .feature-card, .faq-item, .proof-item, .testimonial-card, .trust-badge');

  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
}

// Enhanced parallax effect for hero cards
function setupHeroParallax() {
  const heroVisual = document.querySelector('.hero-visual');
  if (!heroVisual) return;

  let ticking = false;

  window.addEventListener('mousemove', (e) => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const x = (clientX - centerX) / 50;
        const y = (clientY - centerY) / 50;

        const cards = heroVisual.querySelectorAll('.visual-card');
        cards.forEach((card, index) => {
          const depth = (index + 1) * 0.5;
          const currentTransform = window.getComputedStyle(card).transform;

          // Extract rotation from current transform
          let rotation = '0deg';
          if (card.classList.contains('card-1')) rotation = '-8deg';
          else if (card.classList.contains('card-2')) rotation = '5deg';
          else if (card.classList.contains('card-3')) rotation = '-3deg';

          card.style.transform = `
            rotate(${rotation})
            translate(${x * depth}px, ${y * depth}px)
          `;
        });

        // Animate floating badges
        const badges = heroVisual.querySelectorAll('.floating-badge');
        badges.forEach((badge, index) => {
          const badgeDepth = 0.3;
          badge.style.transform = `
            translate(${-x * badgeDepth}px, ${-y * badgeDepth}px)
            rotate(${index === 0 ? '-2deg' : '2deg'})
          `;
        });

        ticking = false;
      });

      ticking = true;
    }
  });
}

// Add pulsing effect to CTA on scroll
function setupCTAPulse() {
  const ctaButtons = document.querySelectorAll('.btn-pulse');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, {
    threshold: 0.5
  });

  ctaButtons.forEach(btn => {
    observer.observe(btn);
  });
}

// Stagger animations for feature cards
function setupStaggeredAnimations() {
  const featureCards = document.querySelectorAll('.feature-card');
  const testimonials = document.querySelectorAll('.testimonial-card');

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const elements = entry.target.parentElement.children;
        Array.from(elements).forEach((el, index) => {
          setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
          }, index * 100);
        });
        observer.unobserve(entry.target.parentElement);
      }
    });
  }, observerOptions);

  if (featureCards.length > 0) {
    observer.observe(featureCards[0].parentElement);
  }

  if (testimonials.length > 0) {
    observer.observe(testimonials[0].parentElement);
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 LYNCK Studio DFY Landing Page - Enhanced Version');

  // Initialize all features
  setupScrollAnimations();
  setupNumberAnimations();
  setupHeroParallax();
  setupCTAPulse();
  setupStaggeredAnimations();

  // Add smooth scroll behavior to all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Log loaded features
  console.log('✓ Scroll animations initialized');
  console.log('✓ Number count-up animations ready');
  console.log('✓ Hero parallax effect active');
  console.log('✓ CTA pulse animations configured');
  console.log('✓ Staggered animations set up');
});
