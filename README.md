# Creaciones Orozco · Web app

Sitio de catálogo y pedidos para tarjetas, calendarios y ruletas digitales personalizadas.
Bilingüe (ES/EN), modo claro/oscuro, instalable como app (PWA) y funciona sin conexión.
En vivo: https://creaciones-orozco.onrender.com

## Qué incluye

- **Aviso de temporada** arriba de la página: cuenta los días para la próxima fecha (San Valentín, Día de las Madres, Día del Padre, Navidad) y dice hasta cuándo pedir.
- **¿Qué quieres celebrar?**: botones de ocasión que abren directo la creación indicada.
- **Catálogo** con filtros, búsqueda, orden por precio y vista rápida con flechas (o deslizando en el celular) para pasar de una creación a otra. Enlace para compartir: `?c=amor`.
- **Pruébala**, con dos pestañas:
  - **Ruleta**: ideas rápidas (pareja, familia, amistades, negocio), premios propios, sonido y vibración al girar, y **"Enviar mi ruleta"**: crea un enlace para que otra persona la gire (`?r=…`).
  - **Calendario de sorpresas**: 24 puertitas que se abren solo en su día de diciembre (fuera de diciembre se pueden abrir todas como muestra).
- **Sección para negocios** con los beneficios y un botón directo a los ejemplos.
- **Arma tu pedido**: arma el mensaje completo y lo abre en WhatsApp; también se puede **copiar** o **enviar por correo** (si configuras `email`). El borrador se guarda en el dispositivo.
- Preguntas frecuentes, redes sociales con íconos, página 404, botón flotante de WhatsApp.
- **SEO y redes**: imagen PNG para compartir en WhatsApp/Facebook, datos estructurados (negocio y preguntas frecuentes), `sitemap.xml`.
- **Rendimiento**: tipografías incluidas en el sitio (sin Google Fonts), íconos PNG para iPhone/Android.

## Cómo editar

| Qué quieres cambiar | Archivo |
|---|---|
| WhatsApp, correo, redes, ubicación, % de anticipo, días de entrega | `config.js` |
| Productos, precios, enlaces de muestra, textos ES/EN | `data.js` (`CO_ITEMS`, `CO_T`) |
| Fechas de temporada | `data.js` (`CO_SEASONS`) |
| Ideas rápidas de la ruleta | `data.js` (`CO_PRESETS`) |
| Mensajes del calendario de muestra | `data.js` (`CO_CAL`) |
| Colores y diseño | `styles.css` |

Es un sitio estático (HTML, CSS y JS sin compilación). Si cambias archivos en `fonts/` o `img/`,
sube el número de `CACHE` en `sw.js` para que los celulares descarguen la versión nueva.

## Ver localmente

```bash
python3 -m http.server 8000
```

y abre http://localhost:8000

## Despliegue

Sitio estático en Render (`render.yaml`, servicio `creaciones-orozco`). Cada `git push` a la rama
conectada en Render vuelve a publicar el sitio automáticamente.
