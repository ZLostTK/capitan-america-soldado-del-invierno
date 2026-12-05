const { chromium } = require('playwright-core')
const path = require('path')
const fs = require('fs')
const wait = ms => new Promise(r => setTimeout(r, ms))

const TOTAL = Number(process.env.TOTAL || 14)
const PORT = Number(process.env.PORT || 3030)
const OUT = process.env.OUT || 'assets'

;(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', headless: true })
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 })
  const errs = []
  page.on('pageerror', e => errs.push(String(e)))
  fs.mkdirSync(OUT, { recursive: true })

  for (let i = 1; i <= TOTAL; i++) {
    // Se navega por URL: con v-click, las flechas avanzan clicks y no diapositivas
    await page.goto(`http://localhost:${PORT}/${i}`, { waitUntil: 'domcontentloaded' })
    await page.evaluate(() => document.fonts.ready)
    await wait(2600)
    await page.addStyleTag({ content: `
      *, *::before, *::after { transition: none !important; animation: none !important; }
      /* Las capturas y el PDF muestran todo el contenido, sin importar los clicks */
      .slidev-vclick-hidden {
        opacity: 1 !important;
        transform: none !important;
        filter: none !important;
        pointer-events: auto !important;
      }
    `})
    // Congela los videos en su fotograma fijo para que la captura sea estable
    await page.evaluate(async () => {
      const vids = [...document.querySelectorAll('.slidev-page-active video')]
      for (const v of vids) {
        v.pause()
        const still = Number(v.dataset.still || 0)
        if (Number.isFinite(still)) {
          v.currentTime = still
          await new Promise(res => {
            if (v.readyState >= 2 && Math.abs(v.currentTime - still) < 0.2) return res()
            v.addEventListener('seeked', res, { once: true })
            setTimeout(res, 1500)
          })
        }
      }
    })
    await wait(500)
    await page.screenshot({ path: path.join(OUT, `shot-${String(i).padStart(2, '0')}.png`) })
    const label = await page.evaluate(() => document.querySelector('.slidev-page-active .eyebrow, .slidev-page-active .cover-eyebrow')?.textContent.trim() ?? 'cover')
    console.log(i, '→', label.slice(0, 40))
  }
  console.log('captured:', TOTAL, 'errors:', errs.slice(0, 3).join(' | ') || 'none')
  await browser.close()
})()
