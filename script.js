const noopAnimation = {
  to() { return noopAnimation; },
  set() { return noopAnimation; },
};

const fallbackGsap = {
  to(target, vars = {}) {
    if (typeof vars.onComplete === 'function') vars.onComplete();
    return noopAnimation;
  },
  from() { return noopAnimation; },
  fromTo(target, fromVars = {}, toVars = {}) {
    if (typeof toVars.onComplete === 'function') toVars.onComplete();
    return noopAnimation;
  },
  set() { return noopAnimation; },
  timeline() { return noopAnimation; },
  utils: {
    toArray(selector) {
      return Array.from(document.querySelectorAll(selector));
    },
  },
};

const gsap = window.gsap || fallbackGsap;
const ScrollTrigger = window.ScrollTrigger || { refresh() {} };

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const body = document.body;
const loader = document.getElementById('loader');
const cursor = document.getElementById('cursor');
const cursorGlow = document.getElementById('cursorGlow');
const scrollProgress = document.getElementById('scrollProgress');
const navToggle = document.getElementById('navToggle');
const navPanel = document.getElementById('navPanel');
const backToTop = document.getElementById('backToTop');
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const sections = Array.from(document.querySelectorAll('[data-section], .hero'));
const magneticElements = Array.from(document.querySelectorAll('.magnetic'));
const tiltElements = Array.from(document.querySelectorAll('.tilt-card'));

const lenis = window.Lenis
  ? new Lenis({
      duration: 1.15,
      smoothWheel: true,
      lerp: 0.08,
      wheelMultiplier: 1,
      infinite: false,
    })
  : null;

function raf(time) {
  if (lenis) {
    lenis.raf(time);
  }
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

if (lenis) {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      lenis.scrollTo(target, {
        offset: -86,
        duration: 1.1,
      });
      navPanel.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function setCursorPosition(x, y) {
  if (prefersReducedMotion) return;
  gsap.to(cursor, { x, y, duration: 0.16, ease: 'power2.out' });
  gsap.to(cursorGlow, { x, y, duration: 0.28, ease: 'power3.out' });
}

window.addEventListener('mousemove', (event) => {
  setCursorPosition(event.clientX, event.clientY);
  updateHeroParallax(event);
});

function updateHeroParallax(event) {
  if (prefersReducedMotion) return;
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const rect = hero.getBoundingClientRect();
  const xPercent = (event.clientX - rect.left) / rect.width - 0.5;
  const yPercent = (event.clientY - rect.top) / rect.height - 0.5;

  gsap.to('.orb-one', { x: xPercent * 40, y: yPercent * 30, duration: 1.1, ease: 'power3.out' });
  gsap.to('.orb-two', { x: xPercent * -28, y: yPercent * -22, duration: 1.1, ease: 'power3.out' });
  gsap.to('.orb-three', { x: xPercent * 18, y: yPercent * 16, duration: 1.1, ease: 'power3.out' });
}


function buildRevealAnimations() {
  if (prefersReducedMotion) {
    gsap.set(['.reveal-block', '.reveal-up', '.reveal-left'], { opacity: 1, x: 0, y: 0 });
    return;
  }

  gsap.utils.toArray('.text-reveal').forEach((el) => {
    const words = el.textContent.trim().split(' ');
    el.innerHTML = words.map((word) => `<span class="reveal-word">${word}</span>`).join(' ');
    gsap.fromTo(
      el.querySelectorAll('.reveal-word'),
      { yPercent: 120, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.05,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      },
    );
  });

  gsap.utils.toArray('.text-reveal-delay').forEach((el) => {
    const words = el.textContent.trim().split(' ');
    el.innerHTML = words.map((word) => `<span class="reveal-word">${word}</span>`).join(' ');
    gsap.fromTo(
      el.querySelectorAll('.reveal-word'),
      { yPercent: 120, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1,
        ease: 'power4.out',
        stagger: 0.045,
        delay: 0.15,
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      },
    );
  });

  gsap.utils.toArray('.reveal-block').forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 82%',
        once: true,
      },
    });
  });

  gsap.utils.toArray('.reveal-up').forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 84%',
        once: true,
      },
    });
  });

  gsap.utils.toArray('.reveal-left').forEach((item) => {
    gsap.to(item, {
      opacity: 1,
      x: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 84%',
        once: true,
      },
    });
  });

  gsap.utils.toArray('.project-card, .expertise-card, .why-card, .case-card').forEach((card, index) => {
    gsap.fromTo(
      card,
      { opacity: 0, y: 32 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay: index * 0.03,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 86%',
          once: true,
        },
      },
    );
  });

  gsap.from('.hero-actions .btn, .hero-stats .stat-card', {
    opacity: 0,
    y: 22,
    duration: 0.9,
    stagger: 0.08,
    ease: 'power3.out',
    delay: 0.25,
  });
}

function setupNavState() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${id}`));
      });
    },
    {
      root: null,
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0.02,
    },
  );

  sections.forEach((section) => observer.observe(section));
}

function setupScrollProgress() {
  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
    backToTop.classList.toggle('is-visible', scrollTop > 600);
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function setupMobileNav() {
  navToggle.addEventListener('click', () => {
    const isOpen = navPanel.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (event) => {
    if (navPanel.contains(event.target) || navToggle.contains(event.target)) return;
    navPanel.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
}

function setupMagneticButtons() {
  magneticElements.forEach((element) => {
    const strength = 18;
    element.addEventListener('mousemove', (event) => {
      const rect = element.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * strength;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * strength;
      gsap.to(element, { x, y, duration: 0.25, ease: 'power3.out' });
    });

    element.addEventListener('mouseleave', () => {
      gsap.to(element, { x: 0, y: 0, duration: 0.35, ease: 'power3.out' });
    });
  });
}

function setupTiltCards() {
  tiltElements.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      if (prefersReducedMotion || window.innerWidth < 860) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotationY: x * 9,
        rotationX: -y * 8,
        transformPerspective: 900,
        duration: 0.4,
        ease: 'power2.out',
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotationY: 0,
        rotationX: 0,
        duration: 0.5,
        ease: 'power3.out',
      });
    });
  });
}

function setupLoader() {
  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

  timeline
    .to('.loader-mark', { scale: 1.04, duration: 0.7 })
    .to('.loader-mark', { rotation: 360, duration: 0.85 }, '<')
    .to(loader, { opacity: 0, duration: 0.85, delay: 0.25, pointerEvents: 'none' })
    .set(loader, { display: 'none' });
}

function setupCaseCards() {
  document.querySelectorAll('.case-card').forEach((card) => {
    card.addEventListener('toggle', () => {
      if (card.open) {
        document.querySelectorAll('.case-card').forEach((other) => {
          if (other !== card) other.removeAttribute('open');
        });
      }
    });
  });
}

function setupBackToTop() {
  backToTop.addEventListener('click', () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.15 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

function setupForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const button = form.querySelector('button');
    const original = button.textContent;
    button.textContent = 'Message Sent';
    button.disabled = true;
    setTimeout(() => {
      button.textContent = original;
      button.disabled = false;
      form.reset();
    }, 1800);
  });
}

function setupReducedMotionFallback() {
  if (!prefersReducedMotion) return;
  body.classList.add('reduce-motion');
  cursor.style.display = 'none';
  cursorGlow.style.display = 'none';
  loader.style.display = 'none';
}

setupReducedMotionFallback();
setupLoader();
buildRevealAnimations();
setupNavState();
setupScrollProgress();
setupMobileNav();
setupMagneticButtons();
setupTiltCards();
setupCaseCards();
setupBackToTop();
setupForm();

window.addEventListener('load', () => {
  ScrollTrigger.refresh();
});


function setupProjectModalGallery() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const modalImg = document.getElementById('modalActiveImg');
  const modalTitle = modal.querySelector('.modal-project-title');
  const dotsContainer = document.getElementById('modalDots');
  const closeBtn = modal.querySelector('.modal-close-btn');
  const overlay = modal.querySelector('.modal-overlay');
  const prevBtn = modal.querySelector('.prev-btn');
  const nextBtn = modal.querySelector('.next-btn');

  if (!modalImg || !modalTitle || !dotsContainer || !closeBtn || !overlay || !prevBtn || !nextBtn) return;

  let activeScreenshots = [];
  let currentIndex = 0;

  document.querySelectorAll('.project-modal-trigger').forEach((trigger) => {
    trigger.setAttribute('role', 'button');
    trigger.setAttribute('tabindex', '0');
    trigger.setAttribute('aria-label', 'View project screenshots');

    const openFromTrigger = () => {
      const card = trigger.closest('.project-card');
      if (!card) return;

      const title = card.getAttribute('data-title') || 'Project Screenshots';
      const screensAttr = card.getAttribute('data-screenshots');
      if (!screensAttr) return;

      activeScreenshots = screensAttr.split(',').map((src) => src.trim()).filter(Boolean);
      if (activeScreenshots.length === 0) return;

      currentIndex = 0;
      modalTitle.textContent = title;
      updateModalImage();
      buildDots();

      modal.classList.add('is-active');
      modal.setAttribute('aria-hidden', 'false');
      body.classList.add('modal-open');
      closeBtn.focus();
      if (lenis) lenis.stop();
    };

    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      openFromTrigger();
    });

    trigger.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      openFromTrigger();
    });
  });

  function updateModalImage() {
    if (activeScreenshots.length === 0) return;

    if (!window.gsap) {
      modalImg.src = activeScreenshots[currentIndex];
      updateDots();
      return;
    }

    gsap.to(modalImg, {
      opacity: 0,
      scale: 0.98,
      duration: 0.12,
      onComplete: () => {
        modalImg.src = activeScreenshots[currentIndex];
        gsap.to(modalImg, { opacity: 1, scale: 1, duration: 0.2 });
        updateDots();
      },
    });
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    activeScreenshots.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.classList.add('modal-dot');
      if (idx === currentIndex) dot.classList.add('active');
      dotsContainer.appendChild(dot);
    });
  }

  function updateDots() {
    const dots = dotsContainer.querySelectorAll('.modal-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentIndex);
    });
  }

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % activeScreenshots.length;
    updateModalImage();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + activeScreenshots.length) % activeScreenshots.length;
    updateModalImage();
  });

  const closeModal = () => {
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    body.classList.remove('modal-open');
    if (lenis) lenis.start();
  };

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('is-active')) {
      closeModal();
    }
  });
}

// Fire execution runtime hook
setupProjectModalGallery();
