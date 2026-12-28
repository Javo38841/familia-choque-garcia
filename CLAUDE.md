# Sitio Familia-Choque-Garcia (gestionado con Zali)

Sitio Astro estático publicado en GitHub Pages: https://javo38841.github.io/familia-choque-garcia/

## Reglas
- Quien pide los cambios es el dueño del sitio y no programa. Haz el cambio directamente.
- Rutas internas y archivos de `public/` SIEMPRE con `url()` de `src/lib/url.ts`
  (el sitio puede vivir en una subcarpeta `/familia-choque-garcia`). Nunca escribas `href="/..."` a mano.
- Imágenes nuevas van en `public/img/`.
- Después de cada cambio corre `npm run build`. Si falla, arréglalo antes de terminar.
- No toques `.github/`, ni `site`/`base` en `astro.config.mjs`.
- No uses git: Zali guarda y publica los cambios por su cuenta.
- Sin dependencias nuevas salvo que sea imprescindible.
