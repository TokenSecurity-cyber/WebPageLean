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

## Generar y publicar

```bash
npm run build
```

El resultado queda en `public/`, listo para Netlify, Vercel, Cloudflare Pages o cualquier hosting estático. Si el sitio se sirve desde una subcarpeta (por ejemplo GitHub Pages de proyecto):

```bash
BASE=/nombre-repo npm run build
```
