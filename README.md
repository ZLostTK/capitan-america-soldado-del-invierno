# Captain America: The Winter Soldier — the hero who inspires

Bilingual Slidev deck (English default, Spanish available) about the film *Captain America: The Winter Soldier* (Marvel Studios, 2014).

| | |
| --- | --- |
| **Live (EN)** | https://zlosttk.github.io/capitan-america-soldado-del-invierno/ |
| **Live (ES)** | https://zlosttk.github.io/capitan-america-soldado-del-invierno/es/ |
| **Repository** | https://github.com/ZLostTK/capitan-america-soldado-del-invierno |

The analysis follows the ideas of the video by **ComicsYotros Pormenores**, «CAPITÁN AMÉRICA FUE TODO lo que NUNCA HIZO SUPERMAN en el DCEU» (https://www.youtube.com/watch?v=47RBVpFWGf4), but the talk is **about the film**: its hero, its conflict, its villain and its message. Two **film clips with original audio** appear on slides 9 and 10, cut from https://www.youtube.com/watch?v=Z2_y5GHLrkg.

## Two languages, two entries

| File | Language | URL in the build |
| --- | --- | --- |
| `slides.md` | English (default) | `/` |
| `slides.es.md` | Spanish | `/es/` |

The pill at the top centre (`global-top.vue`) switches between them and keeps the current slide through the URL hash. Each language is a separate build with its own `--base`, so both are static and instant.

The switch is handled in JavaScript (`@click.prevent.stop` + `location.assign`) because Slidev uses mouse clicks to advance slides and otherwise cancels the link navigation. In development the pill points to the two dev servers (3030 / 3031), so run `npm run dev:all` to use it.

## Slides (14) and who speaks

| # | Slide | Speaker |
| --- | --- | --- |
| 1 | Cover | Both |
| 2 | The film: premise and fact sheet | Alexander |
| 3 | A man out of his time | Jennyfer |
| 4 | The enemy is inside (SHIELD / HYDRA) · **film clip** | Jennyfer |
| 5 | Two ways to write a hero | Alexander |
| 6 | The hero doesn't come out of a bottle | Jennyfer |
| 7 | «Not a perfect soldier, but a good man» | Jennyfer |
| 8 | What Steve does when he isn't fighting | Alexander |
| 9 | Bucky Barnes · **film clip** | Alexander |
| 10 | «You're my mission» · **film clip** | Jennyfer |
| 11 | «The price of freedom is high» | Alexander |
| 12 | The other road: the DCEU's Superman | Alexander |
| 13 | The conclusion: inspire vs. lower | Jennyfer |
| 14 | Closing | Both |

Every slide carries a **«Speaker: …»** chip and **speaker notes** with the suggested script (press `P` or open presenter mode).

## Clips (with audio)

| File | Cut | Content |
| --- | --- | --- |
| `public/media/triskelion.mp4` | **1:52 – 2:05** (12.5 s) | Fury and Steve at the Triskelion: «SHIELD takes the world as it is». |
| `public/media/pelea.mp4` | **0:16 – 1:04** (48 s) | Bucky vs Steve on the helicarrier. |
| `public/media/eres-mi-mision.mp4` | **1:06 – 1:36** (30 s) | «You're my mission». «Then finish it». «'Cause I'm with you 'til the end of the line». |

Cut with `crop` to the picture (letterbox and the source's corner watermark removed), H.264 video and **AAC audio**. The three clips have the same 1280 × 532 frame. Behaviour (`components/ClipVideo.vue`):

- No visible controls, big on the canvas (≈942 × 393 px on a 1600 × 900 canvas).
- **A preview comes first**: the clip shows its own poster with a play button and a «Preview · click to play» pill. It stays paused until you advance.
- Each clip sits inside a `v-click`: the **first click starts playback** with the film's own audio; when it ends the preview returns with «Watch again».
- It pauses when you leave the slide and **stops on the last frame** when it ends (no loop).
- Clicking the video pauses or resumes it. If the browser blocks autoplay with sound, the next click or key starts it.

## Entrance and clicks

- **Everything appears at once with a fade-in** (0.9 s, 18 px rise, 0.1 s delay; `@keyframes contentFadeIn` in `style.css`). No step-by-step reveals in text, cards or images.
- **Only the three videos use a click**: on slides 4, 9 and 10 the player is inside a `v-click`, paused on its preview until you advance.

## Transitions

- Global: `slide-left | slide-right` (in from one side, out the other; reversed when going back).
- Video slides (9 and 10): custom `side` / `side-right` (full-width slide with a fade).
- Cover and closing: `fade`.

## Files

| File | Description |
| --- | --- |
| `slides.md` | English deck (14 slides with speaker notes). |
| `slides.es.md` | Spanish deck. |
| `style.css` | Visual system: dark cinematic theme, Captain red, star, Oswald + Inter + JetBrains Mono. |
| `global-top.vue` | Language switcher (EN / ES), base-aware and hash-preserving. |
| `components/ClipVideo.vue` | Control-less player: appears and plays on its `v-click`, stops at the end. |
| `components/Pic.vue` | Images with the build base prepended (works on GitHub Pages subpaths). |
| `public/img/` | 14 film frames (channel watermark removed with `delogo`). |
| `public/media/` | 2 film clips with audio (H.264 + AAC, 1280 × 532). |
| `Captain-America-The-Winter-Soldier.pdf` | English PDF, 14 pages 16:9 (videos shown as stills). |
| `Capitan-America-y-el-Soldado-del-Invierno.pdf` | Spanish PDF. |
| `tools/capture.js` | Screenshots each slide with Playwright + Chromium (`PORT`, `OUT` env vars). |
| `tools/make-pdf.py` | Joins the screenshots into a PDF. |
| `tools/audit.js` | Checks that no slide overflows the 1600 × 900 canvas. |

## Usage

```bash
npm run dev:all     # both decks       → EN http://localhost:3030 · ES http://localhost:3031
npm run dev         # English deck     → http://localhost:3030
npm run dev:es      # Spanish deck     → http://localhost:3031
npm run build:pages # builds both decks into dist/ (EN at /, ES at /es/)
npm run pdf         # English screenshots + PDF
npm run pdf:es      # Spanish screenshots + PDF
npm run audit       # overflow check
```

In presentation: `←` / `→` to navigate, `P` for notes, `O` for the overview, `F` for full screen. On slides 9 and 10 advance once so the clip appears with its audio.

## Deployment

`.github/workflows/deploy.yml` builds both decks and publishes them with `actions/deploy-pages` on every push to `main`. Pages is set to the *GitHub Actions* source, so there is no `gh-pages` branch.

## Technical notes

- `canvasWidth: 1600`: the canvas is 1600 × 900 and scales to any screen keeping the composition.
- `theme: none` plus custom CSS so the default theme doesn't impose heading sizes.
- Images and clips come from the film and are used for educational purposes; the credit for the original analysis belongs to ComicsYotros Pormenores.

---

## Español

Presentación bilingüe (inglés por defecto, español en `/es/`) sobre *Capitán América y el Soldado del Invierno*.

- **EN:** https://zlosttk.github.io/capitan-america-soldado-del-invierno/
- **ES:** https://zlosttk.github.io/capitan-america-soldado-del-invierno/es/

El selector EN / ES está arriba al centro y conserva la diapositiva. En local, `npm run dev:all` levanta los dos idiomas (3030 / 3031).

El contenido sigue el análisis del video de **ComicsYotros Pormenores**, pero habla de la película. Incluye tres fragmentos con audio original (1:52–2:05, 0:16–1:04 y 1:06–1:36): en las diapositivas 4, 9 y 10 primero se ve una **vista previa con botón de play** y, al avanzar, se reproducen con su audio. Todo el contenido entra con un *fade in* de 0,9 s; solo los videos usan click. El selector EN / ES está en la parte superior central y conserva la diapositiva.
