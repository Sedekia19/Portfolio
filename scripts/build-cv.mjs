// Builds public/cv/Rebeca-Sedekia-CV.pdf from scripts/cv/cv.html.
// Usage: npm run cv   (needs Playwright with Chromium: `npm i -D playwright && npx playwright install chromium`)
import { createRequire } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const source = resolve(root, 'scripts/cv/cv.html')
const output = resolve(root, 'public/cv/Rebeca-Sedekia-CV.pdf')

let chromium
try {
  ;({ chromium } = createRequire(import.meta.url)('playwright'))
} catch {
  console.error('Playwright is not installed. Run: npm i -D playwright && npx playwright install chromium')
  process.exit(1)
}

const browser = await chromium.launch()
const page = await browser.newPage()
await page.goto(pathToFileURL(source).href, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)

// A4 is 297 mm tall; warn if the content no longer fits on one page.
const heightMm = await page.evaluate(() => (document.documentElement.scrollHeight * 25.4) / 96)
if (heightMm > 297) console.warn(`Warning: the CV is ${heightMm.toFixed(0)} mm tall and will spill onto a second page.`)

await page.pdf({ path: output, format: 'A4', printBackground: true, preferCSSPageSize: true })
await browser.close()
console.log(`CV written to ${output}`)
