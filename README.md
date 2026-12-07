# Calendario de Adviento para Maia

Calendario de adviento web con 31 regalos, hecho para Maia de parte de Salvador.

**Demo:** https://Salchavan.github.io/CalendarioAdviento/

---

## Qué es

Una página única con 31 puertas, una por cada día de diciembre de 2026. Cada puerta
guarda un regalo: una foto, un vídeo, un carrusel de fotos, un texto, un poema o una
canción de Spotify.

Las puertas se abren según la fecha local de quien visita la página: solo se puede
abrir el día actual y los anteriores. Los regalos ya abiertos quedan marcados y se
pueden volver a visitar.

Los días **24** y **31** son especiales: puertas doradas, secuencia de revelado de
3 segundos, fanfarria, más confeti y fuegos artificiales.

## Características

- 31 puertas responsive, de 2 a 6 columnas según el ancho.
- Desbloqueo por fecha local, sin backend.
- Rasca y gana para desenvolver: hay que pulsar y arrastrar, no basta un clic.
- Sonidos locales de envoltorio y confeti, más una fanfarria sintetizada.
- Confeti en canvas, cargado solo cuando hace falta.
- Fuegos artificiales en canvas para los días especiales.
- Modal con foto, vídeo, carrusel, texto, poema o reproductor de Spotify.
- Minijuego de puzzle en las fotos, radio en las canciones y cifrado César en los poemas.
- Aplausos al completar cualquier minijuego.
- Resultado de los minijuegos persistido en `localStorage`.
- Estado de regalos abiertos persistido en `localStorage`.
- Animaciones CSS: entrada y salida del modal, fundido del carrusel y piezas del puzzle en movimiento, con respeto por `prefers-reduced-motion`.
- Sin indexación: `noindex` y `robots.txt`.
- Vista previa para WhatsApp con metadatos Open Graph.
- Sin APIs externas ni imágenes remotas. Todo el contenido vive en `public/`.

## Stack

| Pieza | Uso |
| --- | --- |
| React 19 | Interfaz |
| TypeScript | Tipos y lógica |
| Vite 8 | Desarrollo y build |
| Tailwind CSS 4 | Estilos |
| Zustand 5 | Estado persistido |
| Canvas 2D | Confeti |
| Web Audio | Fanfarria |

No hay librería de animación: todo se resuelve con CSS, canvas y Web Audio.

## Estructura

```text
public/
  aplausos.mp3             aplausos al resolver un minijuego
  confeti.mp3              sonido al completar el desenvolvimiento
  envoltorio.mp3           sonido en bucle mientras se rasca
  favicon.svg
  robots.txt
  fonts/great-vibes-latin.woff2
  gifts/                   fotos y vídeos (pendiente de contenido real)
  og.png                   imagen para compartir, 1200x630 (pendiente)

src/
  App.tsx                  cabecera, estado de apertura y modal
  components/
    calendar-grid.tsx      rejilla de las 31 puertas
    gift-door.tsx          estilos, patrones y estados de cada puerta
    gift-modal.tsx         modal del regalo
    gift-content.tsx       foto, vídeo, carrusel, texto, poema y canción
    photo-puzzle.tsx       puzzle de las fotos
    poem-cipher.tsx        cifrado César de los poemas
    radio-tuner.tsx        minijuego de radio para las canciones
    unwrap-overlay.tsx     rasca y gana, secuencia especial
    bell-icon.tsx
    bow-icon.tsx
  data/
    gifts.json             contenido editable de los 31 regalos
    gifts.ts               tipos y búsqueda de regalos
    gifts.test.ts          tests de los datos (en pausa)
  logic/
    calendar.ts            fechas, días especiales, puertas que se abren
    patterns.ts            patrones y colores deterministas
    puzzle.ts              rejilla y desorden del puzzle
    caesar.ts              cifrado César con alfabeto español
    spotify.ts             validación de enlaces de Spotify
    assets.ts              rutas respetando la base de Vite
    confetti.ts            confeti en canvas
    fireworks.ts           fuegos artificiales en canvas
    sound.ts               sonidos de envoltorio, confeti y fanfarria
  store/
    calendar-store.ts      regalos abiertos y resueltos, persistidos
  index.css                tema, patrones y animaciones
```

## Contenido de los regalos

Todo el contenido editable vive en **`src/data/gifts.json`**. No hace falta tocar
código para cambiar fotos, vídeos, poemas ni canciones.

El archivo tiene un único objeto con una lista `gifts`, y dentro un objeto por día
(31 en total):

```json
{
  "gifts": [
    {
      "day": 1,
      "type": "picture",
      "title": "La primera nieve",
      "src": "gifts/dia-01.webp",
      "alt": "Foto de ejemplo del día 1",
      "caption": "Donde empezó todo."
    }
  ]
}
```

### Campos según el tipo

**Foto** (`"type": "picture"`)

```json
{
  "day": 1,
  "type": "picture",
  "title": "La primera nieve",
  "src": "gifts/dia-01.webp",
  "alt": "Descripción de la foto para lectores de pantalla",
  "caption": "Texto opcional bajo la foto"
}
```

**Vídeo** (`"type": "video"`)

```json
{
  "day": 2,
  "type": "video",
  "title": "Momentos en bucle",
  "src": "gifts/dia-02.mp4",
  "poster": "gifts/dia-02.jpg",
  "caption": "Texto opcional bajo el vídeo"
}
```

`poster` es opcional: la imagen que se ve antes de dar al play. Si falta, el vídeo
se muestra negro hasta que carga. El póster no debe llevar texto; el de ejemplo es
un patrón de corazones.

**Poema** (`"type": "poem"`)

```json
{
  "day": 3,
  "type": "poem",
  "title": "Diciembre",
  "lines": [
    "En diciembre la luz se hace casa",
    "y en tu risa se queda a vivir"
  ],
  "author": "Autor opcional"
}
```

Cada elemento de `lines` es un verso. Para dejar un espacio entre estrofas, añade
una línea vacía: `""`.

Antes de ver el poema, aparece cifrado con el cifrado César. Hay que mover la barra
vertical de `0` a `26` hasta que el texto se entienda y mantenerlo ahí 0,8 segundos.
El alfabeto cifrado es `a–z` más `ñ`; las tildes, la diéresis y los signos no
cambian. El desplazamiento correcto se calcula a partir del día. Al resolverlo se
guarda el día; al reabrirlo se ve el poema y el botón **Descifrar de nuevo**.

**Canción** (`"type": "song"`)

```json
{
  "day": 4,
  "type": "song",
  "title": "Nuestra canción",
  "url": "https://open.spotify.com/track/0bYg9bo50gSsH3LtXe2SQn",
  "note": "Texto opcional bajo el reproductor"
}
```

El enlace debe ser completo, del tipo `https://open.spotify.com/track/...`,
`/album/...`, `/playlist/...` o `/episode/...`. Los enlaces cortos `spotify.link`
no valen porque necesitan una petición de red para resolverse.

Antes de ver el reproductor, la canción abre un minijuego de radio: hay que girar
dos ruedas hasta que las dos frecuencias coincidan y mantenerlas así 0,8 segundos.
Se controla arrastrando el ratón o el dedo y con las flechas del teclado. Al
resolverlo se guarda el día y, al volver a abrirlo, aparece el reproductor con el
botón **Sintonizar de nuevo**.

**Carrusel de fotos** (`"type": "carousel"`)

```json
{
  "day": 5,
  "type": "carousel",
  "title": "Nuestros recuerdos",
  "photos": [
    {
      "src": "gifts/dia-05-1.jpg",
      "alt": "Descripción de la primera foto",
      "caption": "Texto opcional de la primera foto"
    },
    {
      "src": "gifts/dia-05-2.jpg",
      "alt": "Descripción de la segunda foto"
    }
  ]
}
```

Cada foto lleva su `src` y su `alt`; `caption` es opcional. El carrusel se cambia
con flechas, deslizando la foto o con los puntos, y el pie cambia con cada foto. En
escritorio las flechas quedan fuera del modal; en móvil, sobre los bordes de la
foto. Las fotos del carrusel no pasan por el puzzle; se ven directamente.

**Texto** (`"type": "text"`)

```json
{
  "day": 6,
  "type": "text",
  "title": "Una carta para ti",
  "body": [
    "Primer párrafo de la carta.",
    "Segundo párrafo, con el texto que quieras."
  ],
  "author": "Firma opcional"
}
```

Cada elemento de `body` es un párrafo. `author` es opcional.

### Dónde van las fotos y los vídeos

Los archivos van en **`public/gifts/`**. En el JSON se escribe la ruta **sin la
barra inicial**:

| Archivo real | Valor en el JSON |
| --- | --- |
| `public/gifts/dia-01.webp` | `"gifts/dia-01.webp"` |
| `public/gifts/dia-02.mp4` | `"gifts/dia-02.mp4"` |

Al compilar, Vite copia `public/` tal cual a `dist/`, así que la ruta final es
`/CalendarioAdviento/gifts/dia-01.webp`. El helper `assetUrl()` añade la base del
sitio; no la escribas a mano.

El nombre del archivo es libre. Los nombres `dia-01`, `dia-02`, … son solo una
convención. Lo importante es que coincidan con el JSON.

Formatos recomendados:

- Fotos: `.webp` a unos 1200–1600 px de ancho. Si usas `.jpg` o `.png` también
  funciona; cambia la extensión en el JSON.
- Vídeos: `.mp4` con códec H.264. Mejor cortos y ligeros (menos de 10–15 MB).
- Póster del vídeo: `.jpg` o `.webp`, del mismo tamaño que el vídeo.

### Cómo editar el JSON

- Usa comillas dobles en claves y textos. Las comillas simples no son válidas.
- Separa cada objeto con una coma, salvo el último de la lista.
- No dejes una coma detrás del último campo de un objeto (JSON no la permite).
- Mantén los 31 días, con `day` del `1` al `31` y sin repetir.
- El campo `type` debe ser exactamente `picture`, `video`, `carousel`, `text`,
  `poem` o `song`.
- Los campos `caption`, `note` y `author` son opcionales; el resto no.
- Para comprobar que el JSON es válido antes de compilar:

```bash
node -e "JSON.parse(require('fs').readFileSync('src/data/gifts.json','utf8')); console.log('JSON válido')"
```

Si un día apunta a un archivo que no existe, el regalo muestra un aviso en lugar
del contenido. El build no falla por eso.

También falta `public/og.png` (1200x630) para la vista previa al compartir.

### Lista de los regalos
1. picture
2. picture
3. picture
4. song / Corazon - Los autenticos decadentes
5. video
6. poem / Amor eterno
7. picture
8. picture
9. song / Juntos - Abel Pintos
10. picture
11. picture
12. poem / Estar contigo
13. video
14. song / Hacer un puente - La Franela
15. picture
16. picture
17. song / Es el amor - Estelares
18. carrusel picture
19. poem / Media naranja
20. picture
21. picture
22. picture
23. song / All I Want for Chrismas is You - Mariah Carey
24. 1000 Robux gift
25. picture
26. picture
27. poem / 
28. picture
29. picture
30. song / Frances limon
31. carrusel picture

## Desarrollo

Requisitos: Node.js y npm.

```bash
npm install
npm run dev       # servidor de desarrollo
npm run build     # comprueba tipos y genera dist/
npm run preview   # sirve el build
npm run lint      # oxlint
npm test          # tests de datos (en pausa)
```

Los tests usan el runner nativo de Node con eliminación de tipos, sin Vitest. Por
ahora están en pausa y no forman parte del flujo de trabajo.

## Despliegue

El proyecto se publica en GitHub Pages bajo la ruta `/CalendarioAdviento/`. Esa
base está configurada en `vite.config.ts`, y `assetUrl()` la aplica a los archivos
de `public/`.

```bash
npm run build
```

El contenido de `dist/` es lo que se publica. GitHub Pages no permite enviar
cabeceras HTTP, así que la desindexación depende de la meta `robots` y de
`public/robots.txt`.

## Plan de desarrollo

### Fase 1 — Base y marca ✅

- Scaffold de Vite, React, TypeScript y Tailwind 4.
- Base `/CalendarioAdviento/`, metadatos, `noindex`, Open Graph y `robots.txt`.
- Paleta, tipografía cursiva autoalojada y cabecera.

### Fase 2 — Lógica y datos ✅

- Fechas de diciembre de 2026, días que se abren y días especiales.
- Validación de enlaces de Spotify.
- Los 31 regalos y sus tipos.

### Fase 3 — Puertas ✅

- 31 puertas con patrones SVG/CSS deterministas.
- Estados cerrada, disponible y abierta.
- Diseño especial para los días 24 y 31, variante del día 18.
- La puerta del día actual se resalta.

### Fase 4 — Desenvolver y modal ✅

- Rasca y gana con puntero o dedo.
- Sonido de envoltorio solo durante la acción.
- Modal con foto, vídeo, poema o Spotify.
- Confeti y sonido al completar.
- Regalos abiertos persistidos y atenuados en la rejilla.
- Los regalos ya abiertos saltan directos al modal.

### Fase 5 — Días especiales ✅

- Secuencia dorada obligatoria de 3 segundos para los días 24 y 31.
- Fanfarria sintetizada, confeti reforzado y fuegos artificiales.
- La secuencia se lanza después del rasca y gana.

### Fase 6 — Minijuegos ✅

- Puzzle de las fotos con rejilla según la proporción y piezas intercambiables.
- Radio de dos ruedas para las canciones, con ruido sintetizado y retención de 0,8 s.
- Cifrado César para los poemas, con barra vertical y retención de 0,8 s.
- Pista emergente a los 10 s en cada minijuego.
- Aplausos al completar el minijuego.
- Resultado resuelto persistido y opción de repetir.

### Fase 7 — Contenido real ⏳

- Sustituir los 31 regalos de ejemplo por fotos, vídeos, poemas y canciones.
- Añadir `public/og.png`.
- Revisar textos, títulos y créditos.

### Fase 8 — Verificación y publicación ⏳

- Probar en móvil y escritorio, incluido el rasca y gana táctil.
- Comprobar carga lenta, peso de medios y reproducción de vídeo.
- Revisar accesibilidad, teclado, foco y movimiento reducido.
- Publicar `dist/` en GitHub Pages.

## Privacidad

No hay backend ni analítica. El estado de las puertas abiertas se guarda solo en el
navegador, bajo la clave `calendario-adviento`. Los iframes de Spotify solo se
cargan al abrir un regalo de tipo canción.
