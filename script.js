/**
 * Aurorae Restoration Services - JavaScript
 * Interactive functionality: Mobile Nav, Smooth Scroll, Testimonial Switcher, Form Handling
 */

document.addEventListener('DOMContentLoaded', () => {
  // 0. Theme Switcher (Default: Light Mode)
  const themeToggle = document.getElementById('themeToggle');

  const getSavedTheme = () => {
    const saved = localStorage.getItem('aurorae-theme');
    // Default to light mode as requested
    return saved === 'dark' ? 'dark' : 'light';
  };

  const updateThemeUI = (theme, animate = false) => {
    if (animate) {
      document.documentElement.classList.add('theme-transitioning');
      setTimeout(() => {
        document.documentElement.classList.remove('theme-transitioning');
      }, 350);
    }

    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aurorae-theme', theme);

    if (themeToggle) {
      const isDark = theme === 'dark';
      themeToggle.setAttribute('aria-checked', isDark ? 'true' : 'false');
      themeToggle.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
    }
  };

  // Synchronize initial theme state
  const currentTheme = getSavedTheme();
  updateThemeUI(currentTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      updateThemeUI(newTheme, true);
    });
  }

  // 1. Header scroll effect
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile Navigation Toggle
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMenu = () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburgerBtn.classList.toggle('active', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  const closeMenu = () => {
    navMenu.classList.remove('open');
    hamburgerBtn.classList.remove('active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', toggleMenu);
  }

  // Close mobile nav when clicking any navigation link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        closeMenu();
      }
    });
  });

  // Close mobile nav on escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
    }
  });

  // 3. Active Nav Link on Scroll Spy (Throttled with requestAnimationFrame for smooth 60/120fps scrolling)
  const sections = document.querySelectorAll('section[id], header[id]');
  let scrollTicking = false;

  const updateActiveNavLink = () => {
    const scrollPosition = window.scrollY + 120;
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
    scrollTicking = false;
  };

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateActiveNavLink);
      scrollTicking = true;
    }
  }, { passive: true });

  // 4. Testimonial Carousel Dots Interaction
  const dots = document.querySelectorAll('.carousel-dots .dot');
  const testimonialCards = document.querySelectorAll('.testimonial-card');

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      dots.forEach(d => d.classList.remove('active'));
      dot.classList.add('active');

      // Highlight corresponding card if present
      if (testimonialCards[index]) {
        testimonialCards[index].scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
        testimonialCards.forEach(c => c.style.borderColor = 'rgba(255, 255, 255, 0.08)');
        testimonialCards[index].style.borderColor = 'var(--cyan-primary)';
        setTimeout(() => {
          testimonialCards[index].style.borderColor = '';
        }, 2000);
      }
    });
  });

  // 5. Callback Form Handling
  const callbackForm = document.getElementById('callbackForm');
  if (callbackForm) {
    callbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const phone = document.getElementById('phoneNumber').value.trim();
      const email = document.getElementById('emailAddress').value.trim();

      if (!fullName || !phone || !email) {
        alert('Please fill out all fields.');
        return;
      }

      // Visual success confirmation
      const submitBtn = callbackForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'REQUEST SENT!';
      submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
      submitBtn.disabled = true;

      setTimeout(() => {
        alert(`Thank you, ${fullName}! We have received your callback request. Our team will contact you at ${phone} promptly.`);
        callbackForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
      }, 600);
    });
  }

  // 6. Smooth Page Load & Scroll Reveal Animations
  const revealSelectors = [
    '.section-title',
    '.feature-item',
    '.emergency-card',
    '.flood-intro',
    '.article-card',
    '.area-card',
    '.testimonial-card',
    '.carousel-dots',
    '.projects-left',
    '.projects-right',
    '.cta-banner'
  ];

  const revealElements = document.querySelectorAll(revealSelectors.join(', '));
  revealElements.forEach(el => el.classList.add('reveal-on-scroll'));

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.08
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  // 7. Advanced 3D Perspective Tilt & Cursor Spotlight on Cards
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const tiltCards = document.querySelectorAll('.emergency-card, .article-card');

    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -5.5;
        const rotateY = ((x - centerX) / centerX) * 5.5;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        card.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.removeProperty('--mouse-x');
        card.style.removeProperty('--mouse-y');
      });
    });
  }
});
