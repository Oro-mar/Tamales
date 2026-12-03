# Creaciones Orozco · Web app

Sitio de catálogo y pedidos para tarjetas, calendarios y ruletas digitales personalizadas. Bilingüe (ES/EN), modo claro/oscuro, instalable como app (PWA).

## Qué incluye

- **Catálogo** con filtros por categoría, búsqueda, orden por precio y vista rápida de cada creación (con enlace para compartir: `?c=amor`).
- **Ruleta de prueba**: el visitante escribe sus propios premios y la gira.
- **Arma tu pedido**: formulario que arma el mensaje completo y lo abre en WhatsApp. El borrador se guarda en el dispositivo.
- Preguntas frecuentes, sección bilingüe, botón flotante de WhatsApp, página 404, SEO básico y funcionamiento sin conexión.

## Cómo editar

| Qué quieres cambiar | Archivo |
|---|---|
| Número de WhatsApp, redes, ubicación, % de anticipo | `config.js` |
| Productos, precios, enlaces de muestra, textos ES/EN | `data.js` |
| Colores y diseño | `styles.css` |

Es un sitio estático (HTML, CSS y JS sin compilación). Cada `git push` a `main` vuelve a publicar el sitio en Render automáticamente.

## Ver localmente

Abre `index.html` en el navegador.
