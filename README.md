# Capitán América y el Soldado del Invierno — el héroe que inspira

**Sitio en vivo:** https://zlosttk.github.io/capitan-america-soldado-del-invierno/

Presentación corta para dos expositores (**Alexander** y **Jennyfer**) sobre la película *Capitán América y el Soldado del Invierno* (Marvel Studios, 2014).

El análisis sigue las ideas del video de **ComicsYotros Pormenores**, «CAPITÁN AMÉRICA FUE TODO lo que NUNCA HIZO SUPERMAN en el DCEU» (https://www.youtube.com/watch?v=47RBVpFWGf4), pero la exposición habla **de la película**: su protagonista, su conflicto, su villano y su mensaje. Del video se incluyen dos **fragmentos de la película con audio** en las diapositivas 9 y 10.

## Idea central

Steve Rogers no se vuelve héroe por el suero, sino por su humanidad: un hombre fuera de su tiempo que, cuando descubre que el enemigo está dentro de su propia agencia, elige seguir siendo él. El contraste con el Superman del DCEU (que se reconstruye a la baja) cierra la presentación.

## Diapositivas (14) y reparto de exposición

| # | Diapositiva | Habla |
| --- | --- | --- |
| 1 | Portada | Ambos |
| 2 | La película: ficha y premisa | Alexander |
| 3 | Un hombre fuera de su tiempo | Jennyfer |
| 4 | El enemigo está dentro (SHIELD / HYDRA) | Jennyfer |
| 5 | Dos formas de escribir a un héroe | Alexander |
| 6 | El héroe no nace de una botella | Jennyfer |
| 7 | «No un soldado perfecto, sino un buen hombre» | Jennyfer |
| 8 | Lo que hace Steve cuando no pelea | Alexander |
| 9 | Bucky Barnes · **fragmento de la película** | Alexander |
| 10 | «Eres mi misión» · **fragmento de la película** | Jennyfer |
| 11 | «El precio de la libertad es alto» | Alexander |
| 12 | El otro camino: el Superman del DCEU | Alexander |
| 13 | La conclusión: inspirar vs. rebajar | Jennyfer |
| 14 | Cierre | Ambos |

Cada diapositiva lleva un chip **«Habla: …»** y **notas del ponente** con el guion sugerido (tecla `P` en el modo presentación o panel de notas).

## Entrada de las diapositivas y clicks

- **Todo el contenido aparece de golpe con un fade in de 0,9 s**: al entrar a cada diapositiva, los bloques (cabecera, texto, tarjetas, figuras y pie) suben 18 px y se funden juntos, con un retardo de 0,1 s para que el efecto se vea después del cambio de diapositiva. La animación es `contentFadeIn` en `style.css`. No hay revelado por pasos en textos, tarjetas ni imágenes.
- **Solo los dos videos usan un click**: en las diapositivas 9 y 10 el reproductor está dentro de un `v-click`, así que aparece y arranca cuando el ponente pulsa `→` / clic. Antes de eso queda oculto y en pausa.

| # | Diapositiva | Pasos |
| --- | --- | --- |
| 1–8, 11–14 | Resto de la presentación | 0 (fade in de todo) |
| 9 | Bucky Barnes | 1 (revela y reproduce el clip) |
| 10 | «Eres mi misión» | 1 (revela y reproduce el clip) |

## Fragmentos de video (con audio)

| Archivo | Recorte | Contenido |
| --- | --- | --- |
| `public/media/pelea.mp4` | **0:16 – 1:04** (48 s) | La pelea de Bucky contra Steve en el helicarrier. |
| `public/media/eres-mi-mision.mp4` | **1:06 – 1:36** (30 s) | «Eres mi misión, eres mi misión». «Termina». «Entonces yo siempre estaré a tu lado». |

Ambos están recortados del video https://www.youtube.com/watch?v=Z2_y5GHLrkg, sin barras negras (`crop=1280:532:0:94`), con video H.264 y **audio AAC original**.

**Comportamiento en la presentación** (componente `components/ClipVideo.vue`):

- Sin controles visibles y a tamaño grande (unos 942 × 393 px en el lienzo de 1600 × 900).
- Cada video está atado a un `v-click`: aparece y **empieza a reproducirse en ese click** (el único de la diapositiva), con el audio original.
- Se pausa al salir de la diapositiva y **al terminar** queda detenido en el último fotograma (no hay bucle).
- Un clic sobre el video lo pausa o lo vuelve a reproducir.
- Si el navegador bloquea el audio automático, el primer clic o tecla lo arranca.

## Transiciones

- **Global:** `slide-left | slide-right` (entra por un lado, sale por el otro; invertido al retroceder).
- **Diapositivas de video (9 y 10):** transición propia `side` / `side-right` (deslizamiento a pantalla completa con fundido).
- **Portada y cierre:** `fade`.

## Archivos

| Archivo | Descripción |
| --- | --- |
| `slides.md` | 14 diapositivas Slidev con notas del ponente. |
| `style.css` | Sistema visual: tema oscuro cinematográfico, rojo Capitán, estrella, Oswald + Inter + JetBrains Mono. |
| `components/ClipVideo.vue` | Reproductor sin controles: aparece y suena en su `v-click`, pausa al terminar. |
| `public/img/` | 14 fotogramas tomados de la película (marca de agua del canal eliminada con `delogo`). |
| `public/media/` | 2 fragmentos de la película con audio (H.264 + AAC, 1280 × 532). |
| `Capitan-America-y-el-Soldado-del-Invierno.pdf` | Versión PDF, 14 páginas 16:9 (los videos aparecen como imagen fija). |
| `assets/shot-*.png` | Capturas de cada diapositiva (se regeneran con `npm run shots`). |
| `tools/capture.js` | Captura las diapositivas con Playwright + Chromium. |
| `tools/make-pdf.py` | Une las capturas en el PDF. |
| `tools/audit.js` | Revisa que ninguna diapositiva desborde el lienzo de 1600 × 900. |

## Uso

```bash
npm run dev         # servidor de desarrollo (http://localhost:3030)
npm run build:pages # build para GitHub Pages (base /capitan-america-soldado-del-invierno/)
npm run build   # build de producción en dist/
npm run pdf     # regenera capturas + PDF
npm run audit   # comprueba desbordes de contenido
```

En presentación: `←` / `→` para navegar, `P` para las notas, `O` para la vista general, `F` para pantalla completa. En las diapositivas 9 y 10 hay que avanzar una vez para que aparezca el video con su audio.

## Notas técnicas

- `canvasWidth: 1600` en el frontmatter: el lienzo es 1600 × 900 y escala a cualquier pantalla manteniendo la composición.
- `theme: none` + CSS propio para evitar que el tema por defecto imponga tamaños de titular.
- Los clips se recortaron con `ffmpeg -ss … -t … -vf crop=1280:532:0:94 -c:v libx264 -crf 23 -c:a aac -b:a 128k -movflags +faststart`.
- Las capturas y el PDF fuerzan todo el contenido visible (`tools/capture.js`), así que el documento no sale con bloques ocultos.
- Las imágenes y los fragmentos provienen de la película y se usan con fines educativos; el mérito del análisis original es de ComicsYotros Pormenores.
- Para recortar otro momento: `ffmpeg -ss <inicio> -i origen.mp4 -t <duración> -vf "crop=1280:532:0:94" -c:v libx264 -crf 23 -c:a aac -b:a 128k -movflags +faststart public/media/nombre.mp4`.
