/* =============================================
   GreenGen Biotech — JavaScript
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ===== ANNOUNCEMENT BAR =====
  const closeAnnouncement = document.getElementById('closeAnnouncement');
  const announcementBar = document.getElementById('announcementBar');
  if (closeAnnouncement && announcementBar) {
    closeAnnouncement.addEventListener('click', () => {
      announcementBar.style.maxHeight = announcementBar.scrollHeight + 'px';
      requestAnimationFrame(() => {
        announcementBar.style.transition = 'max-height 0.4s ease, padding 0.4s ease, opacity 0.4s ease';
        announcementBar.style.maxHeight = '0';
        announcementBar.style.padding = '0';
        announcementBar.style.opacity = '0';
      });
      // Adjust header offset
      setTimeout(() => { announcementBar.style.display = 'none'; }, 400);
    });
  }

  // ===== HEADER SCROLL =====
  const header = document.getElementById('mainHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ===== HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  // Close mobile nav when a link is clicked
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
    });
  });

  // ===== ACTIVE NAV LINK =====
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 120;
      if (window.scrollY >= top) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
    });
  });

  // ===== HERO SLIDER =====
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let sliderInterval;

  function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function startSlider() {
    sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 5500);
  }
  function resetSlider() {
    clearInterval(sliderInterval);
    startSlider();
  }

  document.getElementById('sliderNext').addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    resetSlider();
  });
  document.getElementById('sliderPrev').addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    resetSlider();
  });
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goToSlide(i);
      resetSlider();
    });
  });
  startSlider();

  // ===== HIGHLIGHTS SLIDER (simple scroll) =====
  const hlSlider = document.getElementById('highlightsSlider');
  const hlCards = hlSlider.querySelectorAll('.hl-card');
  let hlPage = 0;
  const hlPerPage = window.innerWidth < 768 ? 1 : 2;

  document.getElementById('hlPrev').addEventListener('click', () => {
    hlPage = Math.max(0, hlPage - 1);
    updateHlSlider();
  });
  document.getElementById('hlNext').addEventListener('click', () => {
    const maxPage = Math.ceil(hlCards.length / hlPerPage) - 1;
    hlPage = Math.min(maxPage, hlPage + 1);
    updateHlSlider();
  });

  function updateHlSlider() {
    const offset = hlPage * 2; // show 2 at a time
    hlCards.forEach((card, i) => {
      card.style.display = (i >= offset && i < offset + 2) ? '' : 'none';
    });
  }

  // ===== CART FUNCTIONALITY =====
  let cartCount = 0;
  const cartCountEl = document.getElementById('cartCount');
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');

  function showToast(msg) {
    toastMsg.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  document.querySelectorAll('.btn-primary, .btn-sm.btn-primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const card = e.target.closest('.hl-card, .collection-card');
      if (card) {
        const title = card.querySelector('.card-title, .hl-title')?.textContent || 'Plant';
        cartCount++;
        cartCountEl.textContent = cartCount;
        showToast(`${title} added to cart!`);
      }
    });
  });

  document.getElementById('cartBtn')?.addEventListener('click', () => {
    if (cartCount > 0) showToast(`You have ${cartCount} item(s) in your cart!`);
    else showToast('Your cart is empty');
  });

  // ===== NEWSLETTER FORM =====
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value;
    showToast(`🎉 Subscribed with ${email}! Welcome to GreenGen.`);
    document.getElementById('newsletterEmail').value = '';
  });

  // ===== CONTACT FORM =====
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✅ Message sent! We\'ll get back within 24 hours.');
    document.getElementById('contactForm').reset();
  });

  // ===== BACK TO TOP =====
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ===== SCROLL REVEAL ANIMATION =====
  const revealElements = document.querySelectorAll(
    '.collection-card, .why-card, .testi-card, .blog-card, .hl-card, .trust-item, .about-feature'
  );
  revealElements.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealElements.forEach(el => observer.observe(el));

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerH = header.offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ===== IMAGE PARALLAX (subtle) =====
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const featuredBg = document.querySelector('.featured-bg');
    if (featuredBg) {
      featuredBg.style.transform = `scale(1.1) translateY(${scrollY * 0.03}px)`;
    }
  });

  // ===== WISHLIST BUTTON TOGGLE =====
  document.getElementById('wishlistBtn')?.addEventListener('click', () => {
    showToast('💚 Wishlist coming soon!');
  });

  // ===== SEARCH BUTTON =====
  document.getElementById('searchBtn')?.addEventListener('click', () => {
    const q = prompt('Search for a bamboo variety...');
    if (q) showToast(`🔍 Searching for "${q}"...`);
  });

  console.log('%c🌿 GreenGen Biotech Website Loaded', 'color: #4a9a4a; font-size: 14px; font-weight: bold;');
});
