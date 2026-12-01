# Blogscar

Blog personal sobre automatización. Hugo + PaperMod, desplegado en GitHub Pages: https://oscarute.github.io/blogscar/

## Publicar un post (sin instalar nada)

Cualquiera de estas dos vías vale; la web se reconstruye sola al hacer merge a `main`.

1. **Desde un chat con Claude** (la vía habitual): pedirle el artículo y que cree el fichero en `content/posts/` con una PR.
2. **A mano en GitHub**: en el repo, *Add file → Create new file*, ruta `content/posts/mi-post/index.md`, con este encabezado:

   ```
   ---
   title: "Título del post"
   date: 2026-12-01T12:00:00+01:00
   draft: false
   tags: ["n8n"]
   summary: "Resumen corto."
   ---
   ```

   Después, *Commit changes → Create a new branch* y abrir la PR.

Notas:
- La `date` no puede ser futura: Hugo oculta los posts con fecha posterior al momento del build.
- `draft: true` oculta el post hasta que se cambie a `false`.
- Imágenes: dejarlas junto al post (`content/posts/mi-post/captura.png`) y enlazarlas solo por el nombre del fichero.

## Trabajar en local (opcional)

Requiere [Hugo](https://gohugo.io/installation/) instalado en tu ordenador. Desde la carpeta del repo:

- `hugo new posts/mi-post/index.md` crea un post nuevo con la plantilla.
- `hugo server -D` lo previsualiza en http://localhost:1313/ (con borradores).
