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
- Se puede poner una `date` futura para programar un post: Hugo lo oculta hasta esa fecha y la web se regenera cada día sobre las 8:07 (hora de Madrid). Para que salga ese mismo día, la hora debe ser anterior (por ejemplo, las 08:00).
- GitHub puede retrasar la ejecución programada, y la desactiva tras 60 días sin actividad en el repo (se reactiva en la pestaña *Actions*).
- `draft: true` oculta el post hasta que se cambie a `false`.
- Imágenes: dejarlas junto al post (`content/posts/mi-post/captura.png`) y enlazarlas solo por el nombre del fichero.

