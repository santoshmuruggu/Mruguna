/* ============================================
   MRUGUNA — Premium Cashew Supply
   JavaScript — Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Preloader ----
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('hidden'), 1000);
  });
  setTimeout(() => preloader.classList.add('hidden'), 3000); // fallback

  // ---- Cursor Glow (desktop only) ----
  const cursorGlow = document.getElementById('cursorGlow');
  let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorGlow.classList.add('active');
    });
    document.addEventListener('mouseleave', () => cursorGlow.classList.remove('active'));

    (function animateGlow() {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
      requestAnimationFrame(animateGlow);
    })();
  }

  // ---- Navbar Scroll ----
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const y = window.scrollY;
    if (y > 60) {
      navbar.classList.add('shadow-[0_20px_40px_rgba(0,0,0,0.3)]');
    } else {
      navbar.classList.remove('shadow-[0_20px_40px_rgba(0,0,0,0.3)]');
    }
    if (y > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ---- Mobile Navigation ----
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');
  const bar1 = document.getElementById('bar1');
  const bar2 = document.getElementById('bar2');
  const bar3 = document.getElementById('bar3');

  let menuOpen = false;

  function toggleMenu() {
    menuOpen = !menuOpen;
    mobileMenu.classList.toggle('open', menuOpen);
    mobileOverlay.classList.toggle('open', menuOpen);

    if (menuOpen) {
      bar1.style.transform = 'rotate(45deg) translate(5px, 5px)';
      bar2.style.opacity = '0';
      bar3.style.transform = 'rotate(-45deg) translate(5px, -5px)';
      document.body.style.overflow = 'hidden';
    } else {
      bar1.style.transform = '';
      bar2.style.opacity = '';
      bar3.style.transform = '';
      document.body.style.overflow = '';
    }
  }

  mobileToggle.addEventListener('click', toggleMenu);
  mobileOverlay.addEventListener('click', toggleMenu);

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      if (menuOpen) toggleMenu();
    });
  });

  // ---- Smooth Scroll ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ---- Active Nav Link ----
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          const isActive = link.dataset.section === id;
          link.classList.toggle('text-orange-400', isActive);
          link.classList.toggle('font-bold', isActive);
          link.classList.toggle('border-b-2', isActive);
          link.classList.toggle('border-orange-500', isActive);
          link.classList.toggle('pb-1', isActive);
          link.classList.toggle('opacity-70', !isActive);
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ---- Scroll Reveal ----
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-scale');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // ---- Counter Animation ----
  const counters = document.querySelectorAll('.counter-value');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 1500;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);

      el.textContent = current + suffix;

      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  // ---- Contact Form ----
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const formSubmitBtn = document.getElementById('formSubmitBtn');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(contactForm).entries());

    if (!data.name || !data.phone || !data.email || !data.message) {
      showStatus('Please fill in all required fields.', false);
      return;
    }

    formSubmitBtn.textContent = 'Sending...';
    formSubmitBtn.disabled = true;
    formSubmitBtn.style.opacity = '0.7';

    setTimeout(() => {
      showStatus('✅ Thank you! Your enquiry has been sent. We\'ll get back to you within 24 hours.', true);
      contactForm.reset();
      formSubmitBtn.textContent = 'Send Inquiry';
      formSubmitBtn.disabled = false;
      formSubmitBtn.style.opacity = '';
    }, 1500);
  });

  function showStatus(msg, success) {
    formStatus.textContent = msg;
    formStatus.className = `rounded-lg p-4 text-sm font-medium ${
      success
        ? 'bg-green-900/30 border border-green-500/30 text-green-400'
        : 'bg-red-900/30 border border-red-500/30 text-red-400'
    }`;
    formStatus.style.display = 'block';

    setTimeout(() => {
      formStatus.style.display = 'none';
    }, 5000);
  }

  // ---- Parallax Hero BG ----
  const heroBg = document.querySelector('#hero img');
  window.addEventListener('scroll', () => {
    if (window.scrollY < window.innerHeight && heroBg) {
      heroBg.style.transform = `translateY(${window.scrollY * 0.2}px) scale(1.05)`;
    }
  }, { passive: true });

});
