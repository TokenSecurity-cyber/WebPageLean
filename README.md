# Sitio personal — Leandro Fagundez

Sitio estático, responsive y sin dependencias. Las páginas se generan con Node a partir de `src/`.

## Estructura de URLs

| Página | Ruta |
|---|---|
| Inicio | `/` |
| Perfil | `/quien-soy/` |
| Consultoría | `/que-hago/` |
| Conferencias | `/conferencias/` (temas, videos, agenda, archivo) |
| Libros | `/libros/` y una ficha por libro en `/libros/<slug>/` |
| Trayectoria | `/trayectoria/`, `/trayectoria/reconocimientos/`, `/trayectoria/premios/` |
| Contacto | `/contacto/` (acepta `?motivo=consultoria|invitacion|prensa|libros`) |

## Editar contenido

Todo el texto está en `src/content.mjs`. **Los datos entre corchetes (`[completar]`, `[año]`, `[Ciudad]`) y los títulos de libros, premios y reconocimientos son de ejemplo**: reemplácelos por la información real antes de publicar. Para agregar un libro, sume una entrada a `books` y se crea su ficha automáticamente.

- Correos, ubicación y perfiles oficiales: `site` y `social`.
- Formulario: si `site.formEndpoint` está vacío, el formulario abre el correo del visitante con el mensaje armado. Para recibirlo directamente, coloque la URL de un servicio como Formspree.
- Estilos: `src/assets/styles.css`. Script del menú y formulario: `src/assets/main.js`.

## Publicar en GitHub Pages

El sitio publicado vive en la carpeta `docs/` de la rama `21st-Sin-PDF`.

1. En GitHub: **Settings → Pages**.
2. En **Build and deployment → Source**, elegir **Deploy from a branch**.
3. En **Branch**, elegir `21st-Sin-PDF` y la carpeta `/docs`, y pulsar **Save**.
4. Esperar 1 o 2 minutos. El sitio queda en `https://tokensecurity-cyber.github.io/WebPageLean/`.

Después de cada cambio en `src/`, regenerar y subir:

```bash
npm run build:pages
git add -A && git commit -m "Actualizar sitio" && git push
```

## Otros hostings

`npm run build` genera el sitio en `public/` para servirlo desde la raíz de un dominio (Netlify, Vercel, Cloudflare Pages, o GitHub Pages con dominio propio).
