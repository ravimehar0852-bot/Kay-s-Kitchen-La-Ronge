/* =============================================
   KAY'S KITCHEN LA RONGE — JAVASCRIPT
   Navigation, Menu filter, Gallery filter, Form
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── NAVIGATION ─── */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const allLinks  = document.querySelectorAll('.nav-link');
  const pages     = document.querySelectorAll('.page');

  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // SPA-style page switching
  function showPage(pageId) {
    pages.forEach(p => {
      p.classList.toggle('hidden', p.id !== pageId);
    });
    allLinks.forEach(l => {
      l.classList.toggle('active', l.dataset.page === pageId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile menu
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  }

  // Attach nav link clicks
  allLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      showPage(link.dataset.page);
    });
  });

  // Also handle footer links and hero buttons
  document.querySelectorAll('[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = a.getAttribute('href').replace('#', '');
      const targetPage = document.getElementById(target);
      if (targetPage && targetPage.classList.contains('page')) {
        e.preventDefault();
        showPage(target);
      }
    });
  });

  /* ─── MENU FILTER ─── */
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuCards = document.querySelectorAll('.menu-card');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.dataset.category;
      menuCards.forEach(card => {
        const show = category === 'all' || card.dataset.category === category;
        card.style.display = show ? 'flex' : 'none';
        if (show) {
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = 'fadeIn 0.35s ease both';
        }
      });
    });
  });

  /* ─── GALLERY FILTER ─── */
  const galBtns  = document.querySelectorAll('.gal-btn');
  const galItems = document.querySelectorAll('.gal-item');

  galBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      galItems.forEach(item => {
        const show = filter === 'all' || item.dataset.filter === filter;
        item.style.display = show ? 'block' : 'none';
      });
    });
  });

  /* ─── CONTACT FORM ─── */
  const form        = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      // Simulate send
      form.style.opacity = '0.5';
      form.style.pointerEvents = 'none';

      setTimeout(() => {
        form.classList.add('hidden');
        formSuccess.classList.remove('hidden');
      }, 800);
    });
  }

  /* ─── WHATSAPP FLOAT — hide/show on scroll ─── */
  const waFloat = document.getElementById('whatsapp-float');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current < 50) {
      waFloat.style.transform = '';
    } else if (current > lastScroll) {
      // Scrolling down — keep visible
      waFloat.style.transform = 'scale(1)';
    }
    lastScroll = current;
  });

  /* ─── SCROLL REVEAL (subtle fade-in) ─── */
  const revealEls = document.querySelectorAll(
    '.special-card, .menu-card, .value-card, .contact-card, .gal-item, .badge'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  revealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = `opacity 0.5s ${i * 0.05}s ease, transform 0.5s ${i * 0.05}s ease`;
    observer.observe(el);
  });

  // Show home page on load
  showPage('home');

});
