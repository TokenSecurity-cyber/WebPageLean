# Leandro Fagúndez — Sitio personal

Sitio estático (HTML, CSS y JS sin dependencias), 100 % responsive. Se puede publicar tal cual en GitHub Pages, Netlify, Vercel o cualquier hosting.

## Ver en local

```bash
python3 -m http.server 8000
```

Abrir http://localhost:8000

## Estructura

| Ruta | Página |
| --- | --- |
| `/` | Inicio con video de apertura |
| `/quien-soy/` | Perfil |
| `/que-hago/` | Consultoría |
| `/conferencias/` | Conferencias |
| `/libros/` | Libros |
| `/trayectoria/` | Reconocimientos y Premios |
| `/contacto/` | Formulario (acepta `?motivo=consultoria|conferencias|prensa`) |

`assets/css/styles.css` · `assets/js/main.js` · `assets/img/` · `assets/video/`

## Pendiente de material (marcado con comentarios `<!-- -->` en el HTML)

- **Video de apertura**: subir a `assets/video/` los cuatro montajes de 15 s
  `apertura-h.mp4`, `apertura-v.mp4` (en silencio, en bucle) y `apertura-voz-h.mp4`, `apertura-voz-v.mp4` (con voz).
  Ajustar los tiempos de `subtitulos.vtt`. Mientras no existan, se muestra el fotograma de respaldo y se ocultan los controles.
- **Fotogramas**: reemplazar `assets/img/fotograma-h.svg` y `fotograma-v.svg` por un cuadro real del montaje.
- **Fotos**: retrato en Perfil (hoy hay un marcador).
- **Libros**: portada oficial, sinopsis, editorial, año y enlace de compra.
- **Conferencias**: URL de inserción del video destacado (`data-embed`), material de archivo y fechas confirmadas.
- **Trayectoria**: año y respaldo de «Visitante Ilustre»; fichas de premios.
- **Contacto**: confirmar el correo (`data-correo`) o configurar un servicio de envío (`data-endpoint`).
- **Pie**: URL de los perfiles oficiales y del sitio de OGreat.
