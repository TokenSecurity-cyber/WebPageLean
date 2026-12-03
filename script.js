(() => {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  const links = [...menu.querySelectorAll('a')];


  // Header background once the page scrolls.
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu.
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });

  // Highlight the section in view.
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        const active = a.getAttribute('href') === `#${entry.target.id}`;
        a.classList.toggle('is-active', active);
        if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  // Links that preselect the contact reason.
  const topic = document.getElementById('f-topic');
  document.querySelectorAll('[data-subject]').forEach((el) => {
    el.addEventListener('click', () => {
      const s = el.dataset.subject;
      topic.value = s.startsWith('Libro') ? 'Libros' : s;
      const msg = document.getElementById('f-msg');
      if (s.startsWith('Libro') && !msg.value) msg.value = `Hola Leandro, me interesa el libro "${s.replace('Libro: ', '')}".`;
    });
  });

  // Contact form: validate, then open the visitor's mail app with the message.
  const form = document.getElementById('contact-form');
  const status = form.querySelector('.form-status');
  const rules = [
    { el: form.nombre, err: 'e-name', check: (v) => v.trim().length >= 2, msg: 'Escribí tu nombre y apellido.' },
    { el: form.email, err: 'e-email', check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: 'Escribí un correo válido, por ejemplo nombre@dominio.com.' },
    { el: form.mensaje, err: 'e-msg', check: (v) => v.trim().length >= 10, msg: 'Contá en al menos 10 caracteres en qué podemos ayudarte.' },
  ];
  const validate = (rule) => {
    const ok = rule.check(rule.el.value);
    rule.el.setAttribute('aria-invalid', String(!ok));
    rule.el.setAttribute('aria-describedby', rule.err);
    document.getElementById(rule.err).textContent = ok ? '' : rule.msg;
    return ok;
  };
  rules.forEach((r) => r.el.addEventListener('blur', () => { if (r.el.value) validate(r); }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const results = rules.map(validate);
    const firstBad = rules[results.indexOf(false)];
    if (firstBad) { firstBad.el.focus(); status.textContent = ''; return; }

    const subject = `${form.motivo.value}: consulta de ${form.nombre.value.trim()}`;
    const body = `${form.mensaje.value.trim()}\n\n${form.nombre.value.trim()}\n${form.email.value.trim()}`;
    window.location.href = `mailto:contacto@leandrofagundez.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Abrimos tu aplicación de correo con el mensaje listo para enviar.';
  });

  // Parallax: each [data-parallax] element moves at its own speed while scrolling.
  // Positive speeds lag behind the scroll (background), negative ones run ahead (foreground).
  // Elements with data-anchor="top" are measured from the top of the page (hero layers);
  // the rest are centred on the viewport so they rest in place when centred on screen.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const layers = [...document.querySelectorAll('[data-parallax]')].map((el) => ({
    el,
    speed: parseFloat(el.dataset.parallax) || 0,
    top: el.dataset.anchor === 'top',
    center: 0,
    height: 0,
  }));
  const heroFade = document.querySelector('[data-hero-fade]');
  let vh = window.innerHeight;
  let intensity = 1;
  let ticking = false;

  const measure = () => {
    vh = window.innerHeight;
    intensity = window.innerWidth < 640 ? 0.55 : 1;
    layers.forEach((l) => l.el.style.setProperty('--py', '0px'));
    layers.forEach((l) => {
      const r = l.el.getBoundingClientRect();
      l.center = r.top + window.scrollY + r.height / 2;
      l.height = r.height;
    });
    render();
  };

  const render = () => {
    ticking = false;
    if (reduceMotion.matches) return;
    const y = window.scrollY;
    const mid = y + vh / 2;
    layers.forEach((l) => {
      // Skip layers far outside the viewport.
      if (Math.abs(mid - l.center) > vh + l.height) return;
      const offset = (l.top ? y : mid - l.center) * l.speed * intensity;
      l.el.style.setProperty('--py', `${offset.toFixed(1)}px`);
    });
    if (heroFade) heroFade.style.setProperty('--hero-fade', Math.max(0, 1 - y / (vh * 0.6)).toFixed(3));
  };

  const requestRender = () => {
    if (!ticking) { ticking = true; requestAnimationFrame(render); }
  };

  window.addEventListener('scroll', requestRender, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  if (document.fonts) document.fonts.ready.then(measure);
  reduceMotion.addEventListener('change', () => {
    if (reduceMotion.matches) layers.forEach((l) => l.el.style.setProperty('--py', '0px'));
    measure();
  });
  measure();

  document.getElementById('year').textContent = new Date().getFullYear();
})();
