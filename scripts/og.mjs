// Link-preview images (1200×630 JPEG, ~100 KB) for WhatsApp, Facebook and X: public/og/<key>.jpg, home.jpg and check.jpg.
// The shop's own name is in og:title (set per link by the edge function); the image names the kind of business.
// Usage: node scripts/og.mjs   (after scripts/stock/fetch.mjs and scripts/previews.mjs)
import { chromium } from 'playwright-core'
import sharp from 'sharp'
import { mkdirSync, readFileSync } from 'node:fs'

const stock = JSON.parse(readFileSync('src/data/stock.generated.json', 'utf8'))
const catalogSrc = readFileSync('src/data/catalog.ts', 'utf8')
const catalog = [...catalogSrc.matchAll(/key: '(\w+)', label: '([^']+)'/g)].map((m) => ({ key: m[1], label: m[2] }))
mkdirSync('public/og', { recursive: true })

const W = 1200
const H = 630
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/'/g, '&#39;')
const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif"

function wrap(text, max) {
  const words = text.split(' ')
  const lines = ['']
  for (const w of words) {
    const cur = lines[lines.length - 1]
    if ((cur + ' ' + w).trim().length > max) lines.push(w)
    else lines[lines.length - 1] = (cur + ' ' + w).trim()
  }
  return lines
}

function textSvg({ eyebrow, title, footer, max = 22 }) {
  const lines = wrap(title, max)
  const size = lines.length > 2 ? 64 : 76
  const startY = 330 - ((lines.length - 1) * size * 1.08) / 2
  return Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="0">
    <stop offset="0" stop-color="#14121f" stop-opacity="0.96"/><stop offset="0.55" stop-color="#14121f" stop-opacity="0.82"/><stop offset="1" stop-color="#14121f" stop-opacity="0.05"/>
  </linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/>
  <text x="72" y="${startY - size - 8}" font-family="${FONT}" font-size="26" font-weight="700" letter-spacing="3" fill="#C9C3FF">${esc(eyebrow.toUpperCase())}</text>
  ${lines.map((l, i) => `<text x="72" y="${startY + i * size * 1.08}" font-family="${FONT}" font-size="${size}" font-weight="700" fill="#FFFFFF">${esc(l)}</text>`).join('')}
  <rect x="72" y="520" width="44" height="44" rx="11" fill="#C9C3FF"/>
  <path transform="translate(72 520) scale(0.6875)" d="M20 16h7v13.5L39.5 16H48L34.8 30.2 48.5 48h-8.7L29.9 34.7 27 37.8V48h-7z" fill="#14121F"/>
  <text x="132" y="551" font-family="${FONT}" font-size="28" font-weight="700" fill="#FFFFFF">Kalvio Build</text>
  <text x="318" y="551" font-family="${FONT}" font-size="26" fill="#FFFFFF" fill-opacity="0.75">${esc(footer)}</text>
</svg>`)
}

for (const { key, label } of catalog) {
  const hero = stock[key].hero
  const src = `public/stock/${key}/hero-${Math.max(...hero.widths)}.webp`
  const [fx, fy] = hero.focus.split(' ').map((v) => parseFloat(v) / 100)
  // Photo on the right two-thirds, cropped around the slot's focus point.
  const meta = await sharp(src).metadata()
  const scale = Math.max(W / meta.width, H / meta.height)
  const rw = Math.round(meta.width * scale)
  const rh = Math.round(meta.height * scale)
  const left = Math.min(Math.max(Math.round(rw * fx - W * 0.62), 0), rw - W)
  const top = Math.min(Math.max(Math.round(rh * fy - H / 2), 0), rh - H)
  const photo = await sharp(src).resize(rw, rh).extract({ left, top, width: W, height: H }).toBuffer()
  const info = await sharp(photo)
    .composite([{ input: textSvg({ eyebrow: 'Free website sample', title: label.replace(' (USA)', ''), footer: '· See your website before you pay' }) }])
    .jpeg({ quality: 78, mozjpeg: true })
    .toFile(`public/og/${key}.jpg`)
  console.log(key.padEnd(16), Math.round(info.size / 1024) + ' KB')
}

// Kalvio Build's own pages: the signboard look of the landing page, drawn by Chrome with the real brand font.
const data = (file, type) => `data:${type};base64,${readFileSync(file).toString('base64')}`
const outfit = data('node_modules/@fontsource/outfit/files/outfit-latin-700-normal.woff2', 'font/woff2')
const phone = (key, left, top) => `<img src="${data(`public/previews/${key}.webp`, 'image/webp')}" style="left:${left}px;top:${top}px">`
const brand = (board, line, phones) => `<!doctype html><style>
  @font-face { font-family: Outfit; font-weight: 700; src: url(${outfit}) }
  * { margin: 0; box-sizing: border-box }
  body { width: ${W}px; height: ${H}px; overflow: hidden; background: #c9c3ff; color: #14121f; font: 700 80px/1.04 Outfit; letter-spacing: -0.03em }
  main { position: absolute; left: 64px; top: 64px; width: 600px }
  .board { display: flex; align-items: center; height: 146px; padding: 0 32px; border-radius: 20px; background: #14121f; color: #fff; font-size: 92px; white-space: nowrap }
  p { margin-top: 24px }
  footer { position: absolute; left: 64px; bottom: 56px; display: flex; align-items: center; gap: 16px; font-size: 38px }
  img { position: absolute; width: 260px; border-radius: 32px; border: 7px solid #14121f; box-shadow: 0 24px 50px -16px rgb(20 18 31 / 0.55) }
</style><main><div class="board">${board}</div><p>${line}</p></main>
<footer><svg width="52" height="52" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#14121F"/><path d="M20 16h7v13.5L39.5 16H48L34.8 30.2 48.5 48h-8.7L29.9 34.7 27 37.8V48h-7z" fill="#C9C3FF"/></svg>Kalvio Build</footer>
${phones}`

const browser = await chromium.launch({ channel: 'chrome' })
const page = await browser.newPage({ viewport: { width: W, height: H } })
for (const [name, html] of [
  ['home', brand('Your shop’s', 'website,<br>before you pay.', phone('restaurant_cafe', 908, 150) + phone('salon_beauty', 724, 56))],
  ['check', brand('myshop.in', 'Is your website<br>still working?', phone('gym_fitness', 908, 150) + phone('jewellery', 724, 56))],
]) {
  await page.setContent(html)
  await page.evaluate(() => document.fonts.ready)
  const info = await sharp(await page.screenshot()).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/og/${name}.jpg`)
  console.log(name.padEnd(16), Math.round(info.size / 1024) + ' KB')
}
await browser.close()
