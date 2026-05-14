# Herencia Danzonera

Sitio estático para `herenciadanzonera.com`, pensado para publicar eventos, crónicas, galerías y episodios con videos de YouTube y transcripciones.

## Estructura

- `Index.html`: página principal.
- `Blog.html`: blog, filtros, eventos y videoteca.
- `Pages/episodes.html`: plantilla dinámica para episodios individuales.
- `Styles.css`: identidad visual y responsive.
- `Scripts.js`: contenido editable y comportamiento.
- `photos/Assets/Logo.png`: logo principal.
- `photos/events/primer-aniversario.jpg`: cartel de referencia.

## Agregar un video

1. Abre `Scripts.js`.
2. Busca `herenciaData.episodes`.
3. Duplica un objeto de episodio.
4. Cambia `id`, `title`, `summary`, `youtubeId`, `image`, `tags` y `transcript`.
5. Usa el ID de YouTube, no la URL completa. En `https://www.youtube.com/watch?v=ABCDEFGHIJK`, el ID es `ABCDEFGHIJK`.

La página pública queda disponible como `Pages/episodes.html?id=ID_DEL_EPISODIO`.
