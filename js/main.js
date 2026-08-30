/* ============================================================
   YUZAM STUDIO — Main JavaScript
   Navigation, scroll effects, WhatsApp integration
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar Scroll Effect ──
  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.navbar__toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  let lastScroll = 0;

  function updateNavbar() {
    const scrollY = window.scrollY;

    if (scrollY > 80) {
      navbar.classList.remove('navbar--transparent');
      navbar.classList.add('navbar--solid');
    } else {
      if (!mobileMenu || !mobileMenu.classList.contains('active')) {
        navbar.classList.add('navbar--transparent');
        navbar.classList.remove('navbar--solid');
      }
    }

    lastScroll = scrollY;
  }

  // Check if page has a hero (transparent nav)
  const hasHero = document.querySelector('.hero');
  if (hasHero) {
    navbar.classList.add('navbar--transparent');
    window.addEventListener('scroll', updateNavbar, { passive: true });
    updateNavbar();
  } else {
    navbar.classList.add('navbar--solid');
  }


  // ── Mobile Menu Toggle ──
  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', () => {
      const isActive = mobileMenu.classList.contains('active');

      if (isActive) {
        mobileMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
        // Restore navbar state based on scroll
        updateNavbar();
      } else {
        mobileMenu.classList.add('active');
        navToggle.classList.add('active');
        document.body.style.overflow = 'hidden';
        // Force solid nav when menu is open
        navbar.classList.remove('navbar--transparent');
        navbar.classList.add('navbar--solid');
      }
    });

    // Close menu when clicking a link
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navToggle.classList.remove('active');
        document.body.style.overflow = '';
        updateNavbar();
      });
    });
  }


  // ── Parallax Hero ──
  const heroImage = document.querySelector('.hero__bg img');
  if (heroImage) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const heroHeight = document.querySelector('.hero').offsetHeight;

      if (scrollY < heroHeight) {
        const parallaxOffset = scrollY * 0.3;
        heroImage.style.transform = `scale(1.08) translateY(${parallaxOffset}px)`;
      }
    }, { passive: true });
  }


  // ── WhatsApp Link Generator ──
  window.openWhatsApp = function(productName) {
    const phone = '94701661889';
    let message;

    if (productName) {
      message = `Hi Yuzam Studio Srilanka, I'm interested in ${productName}. Can you share the details and availability?`;
    } else {
      message = "Hi Yuzam Studio Srilanka, I'm interested in your collection. I'd like to know more about the available pieces.";
    }

    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };


  // ── Collection Filter (if on collections page) ──
  const filterPills = document.querySelectorAll('.filter-pill');
  const productCards = document.querySelectorAll('.product-card');

  if (filterPills.length > 0) {
    filterPills.forEach(pill => {
      pill.addEventListener('click', () => {
        // Update active state
        filterPills.forEach(p => p.classList.remove('filter-pill--active'));
        pill.classList.add('filter-pill--active');

        const category = pill.dataset.category;

        productCards.forEach(card => {
          if (category === 'all' || card.dataset.category === category) {
            card.style.display = '';
            // Re-trigger animation
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            requestAnimationFrame(() => {
              card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            });
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }


  // ── Contact Form Handling ──
  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = contactForm.querySelector('[name="name"]').value;
      const phone = contactForm.querySelector('[name="phone"]').value;
      const message = contactForm.querySelector('[name="message"]').value;

      // Send via WhatsApp with form data
      const waMessage = `Hi Yuzam Studio Srilanka!\n\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
      const url = `https://wa.me/94701661889?text=${encodeURIComponent(waMessage)}`;
      window.open(url, '_blank');

      // Show success feedback
      const btn = contactForm.querySelector('.btn');
      const originalText = btn.textContent;
      btn.textContent = 'Opening WhatsApp...';
      btn.style.backgroundColor = '#25D366';

      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.backgroundColor = '';
        contactForm.reset();
      }, 3000);
    });
  }


  // ── Smooth scroll for anchor links ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  // ── Lazy Loading Images ──
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          img.addEventListener('load', () => {
            img.classList.add('loaded');
          });
          imageObserver.unobserve(img);
        }
      });
    }, { rootMargin: '50px' });

    lazyImages.forEach(img => imageObserver.observe(img));
  }

});
