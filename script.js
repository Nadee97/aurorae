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

  // 3. Active Nav Link on Scroll Spy (Only if section anchors exist on current page)
  const sections = document.querySelectorAll('section[id]');
  let scrollTicking = false;

  const updateActiveNavLink = () => {
    if (!sections.length || window.location.pathname.endsWith('contact.html')) return;
    const scrollPosition = window.scrollY + 120;
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') && link.getAttribute('href').startsWith('#')) {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            }
          }
        });
      }
    });
    scrollTicking = false;
  };

  if (sections.length > 0 && !window.location.pathname.endsWith('contact.html')) {
    window.addEventListener('scroll', () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateActiveNavLink);
        scrollTicking = true;
      }
    }, { passive: true });
  }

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
    '.cta-banner',
    '.contact-hero-title',
    '.contact-hero-desc',
    '.contact-info-card',
    '.contact-form-panel',
    '.map-card-wrapper'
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
    const tiltCards = document.querySelectorAll('.emergency-card, .article-card, .contact-info-card');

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

  // 8. Contact Page: Leaflet Map & Contact Form
  const mapElement = document.getElementById('contactMap');
  if (mapElement && typeof L !== 'undefined') {
    // Melbourne restoration headquarters coordinates
    const officeCoords = [-37.8136, 144.9631];
    const map = L.map('contactMap', {
      center: officeCoords,
      zoom: 14,
      scrollWheelZoom: false
    });

    // Truly Free & Public Tiles (No API key required, highly reliable worldwide CDN)
    // Esri World Topo Map (Light) & Esri World Dark Gray Canvas (Dark)
    const lightTilesUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}';
    const darkTilesUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}';

    const getTileUrl = () => {
      const activeTheme = document.documentElement.getAttribute('data-theme') || 'light';
      return activeTheme === 'dark' ? darkTilesUrl : lightTilesUrl;
    };

    let currentTileLayer = L.tileLayer(getTileUrl(), {
      maxZoom: 18,
      attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
    }).addTo(map);

    // Custom glowing icon
    const customIcon = L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div style="position: relative; display: flex; align-items: center; justify-content: center; width: 38px; height: 38px;">
          <div style="position: absolute; width: 38px; height: 38px; border-radius: 50%; background: rgba(8, 145, 178, 0.35); animation: pulseBeacon 2s infinite;"></div>
          <div style="width: 22px; height: 22px; border-radius: 50%; background: #0891b2; border: 3px solid #ffffff; box-shadow: 0 4px 12px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center;">
            <div style="width: 6px; height: 6px; border-radius: 50%; background: #ffffff;"></div>
          </div>
        </div>
      `,
      iconSize: [38, 38],
      iconAnchor: [19, 19]
    });

    const marker = L.marker(officeCoords, { icon: customIcon }).addTo(map);

    marker.bindPopup(`
      <div class="custom-map-popup">
        <h4>AuroraE Restoration Services</h4>
        <p>37 Restoration Way, Melbourne VIC 3000<br>24/7 Rapid Response Unit & HQ</p>
        <p><strong>Hotline:</strong> <a href="tel:+61455142675">+61 455 142 675</a></p>
        <a href="https://maps.google.com/?q=Melbourne+VIC+3000" target="_blank" rel="noopener noreferrer" class="btn-directions">
          Get Directions &rarr;
        </a>
      </div>
    `).openPopup();

    // Trigger map invalidation on resize/theme switch for smooth display
    window.addEventListener('resize', () => map.invalidateSize());
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        setTimeout(() => {
          if (currentTileLayer) {
            map.removeLayer(currentTileLayer);
          }
          currentTileLayer = L.tileLayer(getTileUrl(), {
            maxZoom: 18,
            attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
          }).addTo(map);
          map.invalidateSize();
        }, 150);
      });
    }
  }

  // 9. Dedicated Contact Form Handler (Pure PHP Ready)
  const contactForm = document.getElementById('mainContactForm');
  const formStatus = document.getElementById('contactFormStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      // If action is configured for PHP (e.g. contact-process.php and exists), standard form submit proceeds.
      // If action is # or empty, provide client validation and friendly simulated success feedback.
      const actionAttr = contactForm.getAttribute('action');
      if (!actionAttr || actionAttr === '#' || actionAttr === '') {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'TRANSMITTING REQUEST...';

        setTimeout(() => {
          if (formStatus) {
            formStatus.className = 'form-status-msg success';
            formStatus.textContent = 'Thank you! Your emergency message has been dispatched to our on-call coordinator. We will reach out immediately.';
          }
          contactForm.reset();
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }, 800);
      }
    });
  }
});

