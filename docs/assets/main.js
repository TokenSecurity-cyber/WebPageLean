// Menú móvil y formulario de contacto
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('is-open', open);
      toggle.querySelector('.menu-label').textContent = open ? 'Cerrar' : 'Menú';
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    matchMedia('(min-width: 961px)').addEventListener('change', (e) => e.matches && setOpen(false));
  }

  const form = document.querySelector('.contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const extras = form.querySelectorAll('.extra');

  const preset = new URLSearchParams(location.search).get('motivo');
  if (preset) {
    const radio = form.querySelector(`input[name="motivo"][value="${CSS.escape(preset)}"]`);
    if (radio) radio.checked = true;
  }
  const syncExtras = () => {
    const motivo = form.motivo.value;
    extras.forEach((el) => (el.hidden = el.dataset.for !== motivo));
  };
  form.addEventListener('change', syncExtras);
  syncExtras();

  const labels = { consultoria: 'Consultoría', invitacion: 'Invitación', prensa: 'Prensa', libros: 'Libros' };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.classList.remove('is-error');
    const required = [...form.querySelectorAll('[required]')];
    let firstInvalid = null;
    required.forEach((el) => {
      const ok = el.value.trim() !== '' && el.checkValidity();
      el.setAttribute('aria-invalid', String(!ok));
      if (!ok && !firstInvalid) firstInvalid = el;
    });
    if (firstInvalid) {
      status.textContent = 'Complete nombre, un correo electrónico válido y el mensaje para enviar.';
      status.classList.add('is-error');
      firstInvalid.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form));
    const endpoint = form.dataset.endpoint;
    if (endpoint) {
      status.textContent = 'Enviando…';
      try {
        const res = await fetch(endpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        if (!res.ok) throw new Error();
        form.reset(); syncExtras();
        status.textContent = 'Mensaje enviado. Recibirá una respuesta en dos a tres días hábiles.';
      } catch {
        status.textContent = 'No se pudo enviar el mensaje. Escriba directamente a ' + form.dataset.email + '.';
        status.classList.add('is-error');
      }
      return;
    }

    const subject = `[${labels[data.motivo] || 'Contacto'}] ${data.nombre}`;
    const lines = [
      data.mensaje, '',
      `Nombre: ${data.nombre}`, `Correo: ${data.email}`,
      data.organizacion && `Organización: ${data.organizacion}`,
      data.motivo === 'invitacion' && data.evento && `Evento: ${data.evento}`,
      data.motivo === 'libros' && data.libros && `Libros: ${data.libros}`,
    ].filter(Boolean);
    location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    status.textContent = 'Se abrió su programa de correo con el mensaje listo para enviar.';
  });
})();
