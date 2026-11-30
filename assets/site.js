/* Yale iGEM — shared behaviour */
  // Nav scroll shadow
  const nav = document.getElementById('main-nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Mobile dropdown menu
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    const setMenu = (open) => {
      navMenu.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };

    navToggle.addEventListener('click', () => {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });

    // close after choosing a destination
    navMenu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        setMenu(false);
        navToggle.focus();
      }
    });

    // tapping outside the panel closes it
    document.addEventListener('click', (e) => {
      if (!navMenu.classList.contains('open')) return;
      if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) setMenu(false);
    });

    // never leave the panel open once the full nav is back
    const wide = window.matchMedia('(min-width: 861px)');
    const onWide = (e) => { if (e.matches) setMenu(false); };
    wide.addEventListener ? wide.addEventListener('change', onWide)
                          : wide.addListener(onWide);
  }

  // Fade-up on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('visible'), delay * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-up').forEach((el, i) => {
    el.dataset.delay = i % 4;
    observer.observe(el);
  });
