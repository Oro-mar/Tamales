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

## Te recuerdo en la distancia (`distancia.html`)

Página para personas que no se pueden ver: un sobre que se abre, un mensaje, un abrazo virtual
(mantener presionado), cuenta regresiva para el reencuentro y una ruleta de promesas.
Sin parámetros se ve como **muestra** (con botones para cambiar de modelo y "Quiero una así").

Para hacer el enlace de un cliente, agrega estos datos (todos opcionales) y mándaselo por WhatsApp:

| Dato | Qué es | Ejemplo |
|---|---|---|
| `t` | Modelo: `rec` = Te recuerdo, `fel` = Felicitándote | `t=fel` |
| `para` | Para quién (activa el modo personalizado) | `para=Abuelita Rosa` |
| `de` | De quién | `de=Tu nieta Ana` |
| `a` / `b` | Ciudad de quien manda / de quien recibe | `a=Chicago&b=Guadalajara` |
| `v` | Fecha del reencuentro (cuenta regresiva) | `v=2027-02-14` |
| `m` | Mensaje propio (si no, usa el del modelo) | `m=Te extraño mucho…` |
| `w` | WhatsApp de quien lo manda (para que le respondan) | `w=13125550123` |
| `lang` | `en` para inglés | `lang=en` |

Ejemplo:
`https://creaciones-orozco.onrender.com/distancia.html?t=fel&para=Abuelita%20Rosa&de=Tu%20nieta%20Ana&a=Chicago&b=Guadalajara&v=2027-02-14`
(los espacios se escriben `%20`; WhatsApp también los acepta si pegas el enlace desde el navegador).

## Tarjetas para toda ocasión (`tarjeta.html`)

`tarjeta.html` sin datos muestra el **selector** de las 12 ocasiones (textos y colores en `ocasiones.js`):
aniversario, graduación, XV años, boda, bautizo, primera comunión, bebé, jubilación,
que te mejores, gracias, condolencias y aniversario luctuoso.
`tarjeta.html?o=graduacion` muestra esa tarjeta como **muestra**.

| Dato | Qué es | Ejemplo |
|---|---|---|
| `o` | Ocasión: `aniversario`, `graduacion`, `xv`, `boda`, `bautizo`, `comunion`, `bebe`, `jubilacion`, `mejorate`, `gracias`, `pesame`, `luctuoso` | `o=luctuoso` |
| `para` | Para quién (activa el modo personalizado) | `para=Familia Ramírez` |
| `de` | De quién | `de=Tus compadres` |
| `quien` | Aniversario luctuoso o condolencias: a quién se recuerda | `quien=Don José` |
| `n` | Aniversario luctuoso: tiempo que ha pasado | `n=5 años` |
| `p` | Aniversario luctuoso: tipo de texto: `general` (cualquier persona), `angelito` (bebé, niño o niña), `joven`, `mama`, `papa`, `abuelos`, `pareja`, `amistad` | `p=joven` |
| `r` | Recuerdos propios, separados con `\|` (hasta 8) | `r=Su risa\|Sus tamales\|Sus canciones` |
| `v` | Fecha del evento (cuenta regresiva) | `v=2027-06-20` |
| `m` | Mensaje propio (si no, usa el de la ocasión) | `m=Te queremos…` |
| `w` | WhatsApp de quien lo manda (para que le respondan) | `w=13125550123` |
| `lang` | `en` para inglés | `lang=en` |

Ejemplo:
`https://creaciones-orozco.onrender.com/tarjeta.html?o=luctuoso&p=abuelos&para=Familia%20Ram%C3%ADrez&quien=Abuelita%20Carmen&n=5%20a%C3%B1os&de=Tus%20nietos`

## Presentación (`presentacion.html`)

Página para presentar el proyecto: 15 muestras ya personalizadas, cada una con lo que conviene
hacer en vivo y un QR grande para que el público la pruebe en su celular.
"Empezar presentación" recorre los QR con las flechas ← →. No aparece en buscadores (noindex).

## Páginas de muestra

Cada producto del catálogo abre su propia página en este mismo sitio:
`crea-tu-ruleta.html`, `san-valentin.html`, `para-mama.html`, `cumpleanos-karla.html`, `dia-del-padre.html`,
`calendario-mariana.html`, `crea-tu-calendario.html`, `taqueria-los-primos.html`, `floreria-petalos.html`,
`bella-rosa.html`, `panaderia-dulce-hogar.html`. Además: `ruleta-bienvenida.html` (descuento para primeros clientes),
`navidad.html`, `cumple-aniversario.html` y `negocios.html` (aparecen como destacados en la página principal).

**Importante:** Render publica la rama `main` de este repositorio (`Oro-mar/Creaciones`).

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
