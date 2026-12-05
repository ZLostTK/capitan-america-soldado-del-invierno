const { chromium } = require('playwright-core')
const wait = ms => new Promise(r => setTimeout(r, ms))
;(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', headless: true })
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } })
  await page.goto('http://localhost:3030/1', { waitUntil: 'domcontentloaded' })
  await page.evaluate(() => document.fonts.ready)
  await wait(4000)
  for (let i = 1; i <= 14; i++) {
    await page.goto(`http://localhost:3030/${i}`, { waitUntil: 'domcontentloaded' })
    await page.evaluate(() => document.fonts.ready)
    await wait(3000)
    const r = await page.evaluate(() => {
      const pg = document.querySelector('.slidev-page-active')
      if (!pg) return { err: 'no active' }
      const b0 = pg.getBoundingClientRect()
      const bad = []
      pg.querySelectorAll('.slide *').forEach(el => {
        if (el.tagName === 'svg' || el.tagName === 'path') return
        const b = el.getBoundingClientRect()
        if (!b.width || !b.height || b0.bottom < 100) return
        if (b.bottom > b0.bottom + 1 || b.right > b0.right + 1 || b.top < b0.top - 1) {
          bad.push(`${el.tagName}.${(el.className || '').toString().slice(0, 24)} t=${Math.round(b.top)} b=${Math.round(b.bottom)}`)
        }
      })
      const img = pg.querySelector('.figure img')
      const ib = img ? img.getBoundingClientRect() : null
      return {
        fontsOswald: document.fonts.check('30px Oswald'),
        h: Math.round(b0.height),
        img: ib ? `${Math.round(ib.width)}x${Math.round(ib.height)}` : null,
        bad: bad.slice(0, 5),
        nBad: bad.length,
      }
    })
    console.log(i, JSON.stringify(r))
  }
  await browser.close()
})()
