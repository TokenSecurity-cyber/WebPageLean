// Generador estático: node src/build.mjs  →  public/   (OUT=docs para GitHub Pages)
// BASE=/subcarpeta node src/build.mjs  si el sitio no se sirve desde la raíz del dominio.
import { mkdir, writeFile, rm, cp } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as C from './content.mjs';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const OUT = process.env.OUT || 'public';
const out = join(root, OUT);
const BASE = (process.env.BASE || '').replace(/\/$/, '');
const u = (p) => (p.startsWith('/') ? BASE + p : p);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `<time datetime="${iso}"><span class="d">${d}</span> <span class="m">${months[m - 1]}</span> <span class="y">${y}</span></time>`;
};

const isCurrent = (href, path) => (href === '/' ? path === '/' : path.startsWith(href));

function header(path) {
  const links = C.nav
    .map((n) => `<li><a href="${u(n.href)}"${isCurrent(n.href, path) ? ' aria-current="page"' : ''}>${n.label}</a></li>`)
    .join('');
  return `
<a class="skip" href="#main">Saltar al contenido</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="${u('/')}" aria-label="${C.site.name}, inicio">
      <span class="brand-name">${C.site.name}</span>
      <span class="brand-role">${C.site.role}</span>
    </a>
    <button class="menu-toggle" aria-expanded="false" aria-controls="site-nav">
      <span class="menu-icon" aria-hidden="true"></span><span class="menu-label">Menú</span>
    </button>
    <nav id="site-nav" class="site-nav" aria-label="Principal">
      <ul>${links}</ul>
    </nav>
  </div>
</header>`;
}

function footer() {
  const social = C.social.map((s) => `<li><a href="${s.href}" rel="me noopener" target="_blank">${s.label}</a></li>`).join('');
  const links = C.nav.map((n) => `<li><a href="${u(n.href)}">${n.label}</a></li>`).join('');
  return `
<footer class="site-footer">
  <div class="wrap">
    <div class="footer-top">
      <p class="footer-cta">¿Tiene un proyecto, una invitación o una consulta de prensa?</p>
      <a class="btn btn-ink" href="${u('/contacto/')}">Escribir a Leandro</a>
    </div>
    <div class="footer-grid">
      <section aria-labelledby="f-contacto">
        <h2 id="f-contacto">Contacto</h2>
        <ul>
          <li><a href="mailto:${C.site.email}">${C.site.email}</a></li>
          <li><a href="mailto:${C.site.pressEmail}">${C.site.pressEmail}</a></li>
          <li>${C.site.location}</li>
        </ul>
      </section>
      <section aria-labelledby="f-perfiles">
        <h2 id="f-perfiles">Perfiles oficiales</h2>
        <ul>${social}</ul>
      </section>
      <section aria-labelledby="f-trayectoria">
        <h2 id="f-trayectoria">Trayectoria</h2>
        <ul class="footer-feature">
          <li><a href="${u('/trayectoria/reconocimientos/')}">Reconocimientos</a></li>
          <li><a href="${u('/trayectoria/premios/')}">Premios</a></li>
        </ul>
      </section>
      <section aria-labelledby="f-sitio">
        <h2 id="f-sitio">Sitio</h2>
        <ul>${links}</ul>
      </section>
    </div>
    <p class="footer-legal">© ${new Date().getFullYear()} ${C.site.name}. ${C.site.role}.</p>
  </div>
</footer>`;
}

function layout({ path, title, description, body, bodyClass = '' }) {
  const fullTitle = path === '/' ? `${C.site.name} · ${C.site.role}` : `${title} · ${C.site.name}`;
  return `<!DOCTYPE html>
<html lang="es" class="no-js">
<head>
<script>document.documentElement.classList.remove("no-js")</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${C.site.url}${path}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta name="theme-color" content="#0F1C2E">
<link rel="icon" href="${u('/assets/favicon.svg')}" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Source+Serif+4:ital,opsz,wght@0,8..60,400..600;1,8..60,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${u('/assets/styles.css')}">
<script src="${u('/assets/main.js')}" defer></script>
</head>
<body class="${bodyClass}">
${header(path)}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>
`;
}

const pageHead = (title, lead, crumbs = []) => `
<section class="page-head">
  <div class="wrap">
    ${crumbs.length ? `<nav class="crumbs" aria-label="Ruta"><ol>${crumbs.map((c) => `<li><a href="${u(c.href)}">${c.label}</a></li>`).join('')}<li aria-current="page">${title}</li></ol></nav>` : ''}
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
  </div>
</section>`;

const bookCover = (b, size = '') => `
<div class="cover ${size}" style="--cover:${b.cover}" aria-hidden="true">
  <span class="cover-title">${b.title}</span>
  <span class="cover-author">${C.site.name}</span>
</div>`;

// ---------- Páginas ----------
const pages = [];

// Inicio
pages.push({
  path: '/',
  title: 'Inicio',
  description: `${C.site.name}, ${C.site.role.toLowerCase()}. Consultoría, conferencias y libros sobre comunicación política digital.`,
  bodyClass: 'home',
  body: `
<section class="hero">
  <div class="wrap hero-inner">
    <h1 class="hero-name"><span>Leandro</span> <span>Fagundez</span></h1>
    <div class="hero-side">
      <p class="hero-role">${C.site.role}</p>
      <p class="hero-statement">${C.home.statement}</p>
      <div class="actions">
        <a class="btn btn-ink" href="${u('/que-hago/')}">Ver servicios de consultoría</a>
        <a class="btn btn-line" href="${u('/contacto/')}">Contactar</a>
      </div>
    </div>
  </div>
</section>

<section class="index-areas" aria-labelledby="areas-title">
  <div class="wrap">
    <h2 id="areas-title" class="visually-hidden">Áreas del sitio</h2>
    <ul class="area-list">
      ${C.home.areas
        .map(
          (a) => `<li><a href="${u(a.href)}"><span class="area-title">${a.title}</span><span class="area-text">${a.text}</span></a></li>`,
        )
        .join('')}
    </ul>
  </div>
</section>

<section class="section home-feature">
  <div class="wrap split">
    <div>
      <h2>Último libro</h2>
      <div class="feature-book">
        ${bookCover(C.books[0])}
        <div>
          <h3><a href="${u(`/libros/${C.books[0].slug}/`)}">${C.books[0].title}</a></h3>
          <p class="muted">${C.books[0].subtitle}</p>
          <p>${C.books[0].summary}</p>
        </div>
      </div>
    </div>
    <div>
      <h2>Próximas conferencias</h2>
      <ul class="agenda">
        ${C.talks.upcoming.map((e) => `<li>${fmtDate(e.date)}<div><strong>${e.title}</strong><span class="muted">${e.place}</span></div></li>`).join('')}
      </ul>
      <p><a class="link" href="${u('/conferencias/')}">Ver agenda y archivo completo</a></p>
    </div>
  </div>
</section>`,
});

// Perfil
pages.push({
  path: '/quien-soy/',
  title: 'Quién soy',
  description: `Biografía, formación y docencia de ${C.site.name}.`,
  body: `
${pageHead('Quién soy', C.profile.intro)}
<section class="section">
  <div class="wrap split split-wide">
    <figure class="portrait">
      <div class="portrait-frame" role="img" aria-label="Retrato de ${C.site.name}"><span>LF</span></div>
      <figcaption>${C.site.name}, ${C.site.role.toLowerCase()}.</figcaption>
    </figure>
    <div class="prose">
      <h2>Biografía</h2>
      ${C.profile.bio.map((p) => `<p>${p}</p>`).join('')}
    </div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap split">
    <div>
      <h2>Formación</h2>
      <ul class="entries">
        ${C.profile.education.map((e) => `<li><strong>${e.title}</strong><span class="muted">${e.place}, ${e.year}</span></li>`).join('')}
      </ul>
    </div>
    <div>
      <h2>Docencia</h2>
      <ul class="entries">
        ${C.profile.teaching.map((e) => `<li><strong>${e.title}</strong><span class="muted">${e.place}</span><span>${e.text}</span></li>`).join('')}
      </ul>
    </div>
  </div>
</section>`,
});

// Consultoría
pages.push({
  path: '/que-hago/',
  title: 'Qué hago',
  description: 'Consultoría en estrategia política digital: campañas, comunicación de gobierno, datos, crisis y formación.',
  body: `
${pageHead('Qué hago', C.consulting.intro)}
<section class="section">
  <div class="wrap">
    <h2>Áreas de trabajo</h2>
    <dl class="grid-defs">
      ${C.consulting.areas.map((a) => `<div><dt>${a.title}</dt><dd>${a.text}</dd></div>`).join('')}
    </dl>
  </div>
</section>
<section class="section section-ink">
  <div class="wrap">
    <h2>Cómo trabajamos juntos</h2>
    <ol class="steps">
      ${C.consulting.steps.map((s) => `<li><h3>${s.title}</h3><p>${s.text}</p></li>`).join('')}
    </ol>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <h2>Formatos de colaboración</h2>
    <ul class="formats">
      ${C.consulting.formats.map((f) => `<li><h3>${f.title}</h3><p>${f.text}</p></li>`).join('')}
    </ul>
    <div class="actions"><a class="btn btn-ink" href="${u('/contacto/?motivo=consultoria')}">Solicitar una consultoría</a></div>
  </div>
</section>`,
});

// Conferencias
pages.push({
  path: '/conferencias/',
  title: 'Conferencias',
  description: `Temas, videos, agenda y archivo de conferencias de ${C.site.name}.`,
  body: `
${pageHead('Conferencias', C.talks.intro)}
<nav class="subnav" aria-label="En esta página"><div class="wrap"><ul>
  <li><a href="#temas">Temas</a></li><li><a href="#videos">Videos</a></li><li><a href="#agenda">Agenda</a></li><li><a href="#archivo">Archivo</a></li>
</ul></div></nav>
<section class="section" id="temas">
  <div class="wrap">
    <h2>Temas</h2>
    <dl class="grid-defs">
      ${C.talks.topics.map((t) => `<div><dt>${t.title}</dt><dd>${t.text}</dd></div>`).join('')}
    </dl>
  </div>
</section>
<section class="section section-alt" id="videos">
  <div class="wrap">
    <h2>Videos</h2>
    <ul class="videos">
      ${C.talks.videos
        .map(
          (v) => `<li><a href="${v.href}" target="_blank" rel="noopener"><span class="video-thumb" aria-hidden="true"><span class="play"></span></span><strong>${v.title}</strong><span class="muted">${v.place}</span></a></li>`,
        )
        .join('')}
    </ul>
  </div>
</section>
<section class="section" id="agenda">
  <div class="wrap split">
    <div>
      <h2>Agenda</h2>
      <ul class="agenda">
        ${C.talks.upcoming.map((e) => `<li>${fmtDate(e.date)}<div><strong>${e.title}</strong><span class="muted">${e.place}</span></div></li>`).join('')}
      </ul>
    </div>
    <div class="invite">
      <h2>Invitar a Leandro</h2>
      <p>Para congresos, clases magistrales, paneles o capacitaciones, envíe la fecha, el lugar, el público esperado y el formato del evento.</p>
      <a class="btn btn-ink" href="${u('/contacto/?motivo=invitacion')}">Enviar una invitación</a>
    </div>
  </div>
</section>
<section class="section section-alt" id="archivo">
  <div class="wrap">
    <h2>Archivo</h2>
    <ul class="agenda agenda-archive">
      ${C.talks.archive.map((e) => `<li>${fmtDate(e.date)}<div><strong>${e.title}</strong><span class="muted">${e.place}</span></div></li>`).join('')}
    </ul>
  </div>
</section>`,
});

// Libros
pages.push({
  path: '/libros/',
  title: 'Libros',
  description: `Catálogo de libros de ${C.site.name} sobre comunicación y estrategia política.`,
  body: `
${pageHead('Libros', 'Publicaciones sobre comunicación de gobierno, campañas electorales y estrategia digital. Cada libro tiene su propia ficha.')}
<section class="section">
  <div class="wrap">
    <ul class="books">
      ${C.books
        .map(
          (b) => `<li><a href="${u(`/libros/${b.slug}/`)}">${bookCover(b)}<h2>${b.title}</h2><p class="muted">${b.subtitle}</p></a></li>`,
        )
        .join('')}
    </ul>
  </div>
</section>`,
});

for (const b of C.books) {
  const others = C.books.filter((x) => x.slug !== b.slug);
  pages.push({
    path: `/libros/${b.slug}/`,
    title: b.title,
    description: `${b.title}: ${b.subtitle}. Libro de ${C.site.name}.`,
    body: `
${pageHead(b.title, b.subtitle, [{ href: '/libros/', label: 'Libros' }])}
<section class="section">
  <div class="wrap book-detail">
    ${bookCover(b, 'cover-lg')}
    <div class="prose">
      <h2>Sobre el libro</h2>
      <p>${b.summary}</p>
      <h2>Contenido</h2>
      <ol class="toc">${b.contents.map((c) => `<li>${c}</li>`).join('')}</ol>
      <dl class="specs">
        <div><dt>Editorial</dt><dd>${b.publisher}</dd></div>
        <div><dt>Año</dt><dd>${b.year}</dd></div>
        <div><dt>Páginas</dt><dd>${b.pages}</dd></div>
        <div><dt>ISBN</dt><dd>${b.isbn}</dd></div>
      </dl>
      <div class="actions">${b.buy.map((l) => `<a class="btn btn-ink" href="${u(l.href)}">${l.label}</a>`).join('')}
        <a class="btn btn-line" href="${u('/contacto/?motivo=prensa')}">Solicitar material de prensa</a></div>
    </div>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <h2>Otros libros</h2>
    <ul class="books books-sm">
      ${others.map((o) => `<li><a href="${u(`/libros/${o.slug}/`)}">${bookCover(o)}<h3>${o.title}</h3></a></li>`).join('')}
    </ul>
  </div>
</section>`,
  });
}

// Trayectoria
const honorList = (items) => `
<ol class="honors" reversed>
  ${items.map((h) => `<li><span class="honor-year">${h.year}</span><div><h3>${h.title}</h3><p class="muted">${h.by}</p>${h.text ? `<p>${h.text}</p>` : ''}</div></li>`).join('')}
</ol>`;

pages.push({
  path: '/trayectoria/',
  title: 'Trayectoria',
  description: `Trayectoria, reconocimientos y premios de ${C.site.name}.`,
  body: `
${pageHead('Trayectoria', 'Un recorrido por los hitos profesionales, los reconocimientos y los premios recibidos.')}
<section class="section">
  <div class="wrap">
    <ul class="doors">
      <li><a href="${u('/trayectoria/reconocimientos/')}"><span class="door-count">${C.recognitions.length}</span><span class="door-title">Reconocimientos</span><span class="door-text">Distinciones académicas, institucionales y profesionales.</span></a></li>
      <li><a href="${u('/trayectoria/premios/')}"><span class="door-count">${C.awards.length}</span><span class="door-title">Premios</span><span class="door-text">Premios a campañas, proyectos de gobierno y publicaciones.</span></a></li>
    </ul>
  </div>
</section>
<section class="section section-alt">
  <div class="wrap">
    <h2>Hitos</h2>
    <ol class="timeline">
      ${C.milestones.map((m) => `<li><span class="honor-year">${m.year}</span><p>${m.text}</p></li>`).join('')}
    </ol>
  </div>
</section>`,
});

pages.push({
  path: '/trayectoria/reconocimientos/',
  title: 'Reconocimientos',
  description: `Reconocimientos recibidos por ${C.site.name}.`,
  body: `
${pageHead('Reconocimientos', 'Distinciones académicas, institucionales y profesionales.', [{ href: '/trayectoria/', label: 'Trayectoria' }])}
<section class="section"><div class="wrap">${honorList(C.recognitions)}
  <p><a class="link" href="${u('/trayectoria/premios/')}">Ver premios</a></p></div></section>`,
});

pages.push({
  path: '/trayectoria/premios/',
  title: 'Premios',
  description: `Premios recibidos por ${C.site.name}.`,
  body: `
${pageHead('Premios', 'Premios a campañas, proyectos de comunicación de gobierno y publicaciones.', [{ href: '/trayectoria/', label: 'Trayectoria' }])}
<section class="section"><div class="wrap">${honorList(C.awards)}
  <p><a class="link" href="${u('/trayectoria/reconocimientos/')}">Ver reconocimientos</a></p></div></section>`,
});

// Contacto
pages.push({
  path: '/contacto/',
  title: 'Contacto',
  description: `Solicitudes de consultoría, invitaciones, prensa y libros para ${C.site.name}.`,
  body: `
${pageHead('Contacto', 'Elija el motivo de su mensaje para que llegue a la persona indicada. Respondemos en un plazo de dos a tres días hábiles.')}
<section class="section">
  <div class="wrap contact">
    <form class="contact-form" data-endpoint="${esc(C.site.formEndpoint)}" data-email="${C.site.email}" novalidate>
      <fieldset class="reasons">
        <legend>Motivo</legend>
        ${C.contactReasons
          .map(
            (r, i) => `<label class="reason"><input type="radio" name="motivo" value="${r.value}"${i === 0 ? ' checked' : ''}><span><strong>${r.label}</strong><span class="muted">${r.text}</span></span></label>`,
          )
          .join('')}
      </fieldset>
      <div class="fields">
        <label>Nombre y apellido<input name="nombre" autocomplete="name" required></label>
        <label>Correo electrónico<input name="email" type="email" autocomplete="email" required></label>
        <label>Organización o medio <span class="opt">(opcional)</span><input name="organizacion" autocomplete="organization"></label>
        <label class="extra" data-for="invitacion">Fecha y lugar del evento<input name="evento"></label>
        <label class="extra" data-for="libros">Libro y cantidad de ejemplares<input name="libros"></label>
        <label class="full">Mensaje<textarea name="mensaje" rows="6" required></textarea></label>
      </div>
      <p class="form-status" role="status" aria-live="polite"></p>
      <button class="btn btn-ink" type="submit">Enviar mensaje</button>
    </form>
    <aside class="contact-aside">
      <h2>Correo directo</h2>
      <p>Consultoría, invitaciones y libros<br><a href="mailto:${C.site.email}">${C.site.email}</a></p>
      <p>Prensa<br><a href="mailto:${C.site.pressEmail}">${C.site.pressEmail}</a></p>
      <h2>Perfiles oficiales</h2>
      <ul>${C.social.map((s) => `<li><a href="${s.href}" target="_blank" rel="me noopener">${s.label}</a></li>`).join('')}</ul>
    </aside>
  </div>
</section>`,
});

// 404
pages.push({
  path: '/404.html',
  file: '404.html',
  title: 'Página no encontrada',
  description: 'La página solicitada no existe.',
  body: `${pageHead('Página no encontrada', 'La dirección no existe o cambió. Use el menú o vuelva al inicio.')}
<section class="section"><div class="wrap"><a class="btn btn-ink" href="${u('/')}">Volver al inicio</a></div></section>`,
});

// ---------- Escritura ----------
await rm(out, { recursive: true, force: true });
for (const p of pages) {
  const file = p.file ? join(out, p.file) : join(out, p.path, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, layout(p));
}
await cp(join(root, 'src/assets'), join(out, 'assets'), { recursive: true });
const urls = pages.filter((p) => !p.file).map((p) => `<url><loc>${C.site.url}${p.path}</loc></url>`).join('');
await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`);
await writeFile(join(out, '.nojekyll'), '');
await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${C.site.url}/sitemap.xml\n`);
console.log(`Generadas ${pages.length} páginas en ${OUT}/${BASE ? ` (base ${BASE})` : ''}`);
