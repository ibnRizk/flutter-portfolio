// Pulls icons, screenshots and ratings for every app from the App Store and Google Play.
// Run with: node scripts/fetch-store.mjs   (needs Playwright for the Play Store fallback)
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
import { execFileSync } from 'node:child_process'
import { projects } from '../src/data/projects.js'

const require = createRequire(import.meta.url)
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const out = path.join(root, 'public/apps')
const only = process.argv.slice(2)

// curl honours the environment's HTTPS proxy, Node's fetch does not.
async function download(url, file) {
  execFileSync('curl', ['-sfL', '--retry', '2', '-o', file, url])
}
const getJson = (url) => { try { return JSON.parse(execFileSync('curl', ['-sfL', url]).toString()) } catch { return null } }

async function apple(p) {
  const id = p.appStore?.match(/id(\d+)/)?.[1]
  if (!id) return null
  for (const c of ['eg', 'sa', 'ae', 'us', 'kw', 'gb']) {
    const r = getJson(`https://itunes.apple.com/lookup?id=${id}&country=${c}`)
    const a = r?.results?.[0]
    if (a) return {
      icon: a.artworkUrl512,
      shots: (a.screenshotUrls || []).map(u => u.replace(/\/\d+x\d+bb\.(png|jpg)$/, '/600x0w.webp')),
      rating: a.averageUserRating ? +a.averageUserRating.toFixed(1) : null,
      ratingCount: a.userRatingCount || null,
      description: a.description,
    }
  }
  return null
}

let browser
async function play(p) {
  if (!p.googlePlay) return null
  const { chromium } = require('playwright')
  browser ??= await chromium.launch()
  const page = await browser.newPage({ locale: 'en-US' })
  const url = p.googlePlay.split('&')[0] + '&hl=en&gl=us'
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 })
    await page.waitForTimeout(1500)
    return await page.evaluate(() => {
      const icon = document.querySelector('img[itemprop="image"]')?.src
        || [...document.querySelectorAll('img[alt="Icon image"]')].map(i => i.src)[0]
      const shots = [...document.querySelectorAll('img[alt="Screenshot image"], [data-screenshot-index] img')]
        .map(i => (i.getAttribute('srcset') || '').split(' ')[0] || i.src)
        .filter(Boolean)
      const rating = parseFloat(document.querySelector('[itemprop="starRating"] div, div[aria-label^="Rated"]')?.textContent) || null
      const dl = [...document.querySelectorAll('div')].find(d => d.nextElementSibling?.textContent === 'Downloads')?.textContent || null
      const description = document.querySelector('[data-g-id="description"]')?.innerText || null
      return { icon, shots: [...new Set(shots)], rating, downloads: dl, description }
    })
  } catch (e) { console.error('play fail', p.slug, e.message); return null }
  finally { await page.close() }
}

const big = u => u.replace(/=w\d+-h\d+.*$|=s\d+.*$/, '') + (u.includes('googleusercontent') ? '=w720' : '')

const manifestPath = path.join(root, 'src/data/store.json')
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {}

for (const p of projects) {
  if (only.length && !only.includes(p.slug)) continue
  const a = await apple(p)
  const g = await play(p)
  const dir = path.join(out, p.slug)
  fs.rmSync(dir, { recursive: true, force: true })
  fs.mkdirSync(dir, { recursive: true })
  const entry = { rating: a?.rating ?? g?.rating ?? null, ratingCount: a?.ratingCount ?? null, downloads: g?.downloads ?? null, icon: null, shots: [] }
  const iconUrl = (g?.icon && big(g.icon).replace('=w720', '=s512')) || a?.icon
  if (iconUrl) { try { await download(iconUrl, path.join(dir, 'icon.png')); entry.icon = 'icon.png' } catch (e) { console.error(e.message) } }
  const shots = (g?.shots?.length ? g.shots.map(big) : a?.shots || []).slice(0, 8)
  for (const [i, u] of shots.entries()) {
    const ext = u.includes('.webp') ? 'webp' : u.includes('googleusercontent') ? 'webp' : 'png'
    const name = `shot-${i + 1}.${ext}`
    try { await download(u.includes('googleusercontent') ? u + '-rw' : u, path.join(dir, name)); entry.shots.push(name) } catch (e) { console.error(e.message) }
  }
  entry.source = g?.shots?.length ? 'play' : a?.shots?.length ? 'appstore' : 'none'
  manifest[p.slug] = entry
  console.log(p.slug.padEnd(20), entry.source.padEnd(9), 'icon:', !!entry.icon, 'shots:', entry.shots.length, 'rating:', entry.rating, 'dl:', entry.downloads)
}
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n')
await browser?.close()
