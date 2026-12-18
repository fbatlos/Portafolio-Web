# Portafolio · Francisco José Batista de los Santos

Portafolio personal de desarrollador backend junior (Java · Kotlin · Spring Boot). Sitio estático sin dependencias ni paso de build, publicado en GitHub Pages.

**Demo:** https://fbatlos.github.io/Portafolio-Web/

## Qué incluye

- Tema oscuro/claro con detección de preferencia del sistema y sin parpadeo inicial.
- Español e inglés nativos e instantáneos; resto de idiomas vía Google Translate bajo demanda.
- Navegación con *scroll spy* y barra de progreso de lectura.
- Datos de cada repositorio (lenguaje y última actualización) desde la API pública de GitHub, con caché de 1 h y degradación silenciosa si falla.
- Accesibilidad: enlace "saltar al contenido", foco visible, contraste AA, `prefers-reduced-motion`.
- SEO y compartir: metadatos Open Graph/Twitter con imagen propia, JSON-LD (`Person`, `ProfilePage`), `sitemap.xml`, `robots.txt`, `404.html`.
- Rendimiento: imágenes en WebP, carga diferida, fuente con `display=swap`, JS sin librerías.
- Hoja de estilos de impresión.
- Casos de estudio con diagramas de arquitectura en SVG, tarjeta de código en el hero, stack en bento grid y CV descargable en `cv/`.

## Estructura

```
index.html   contenido y metadatos
style.css    estilos (variables CSS, temas, responsive, print)
app.js       i18n, tema, navegación, copiar email, metadatos de repos
404.html     página de error
cv/          CV en PDF (sin datos de contacto privados)
img/         imágenes (WebP) y favicon.svg / og-image.jpg
```

## Desarrollo local

No requiere instalación. Sirve la carpeta con cualquier servidor estático:

```bash
python -m http.server 8000
```

Después abre http://localhost:8000.

## Despliegue

GitHub Pages desde la rama principal. Al añadir contenido, actualiza `lastmod` en `sitemap.xml`.
