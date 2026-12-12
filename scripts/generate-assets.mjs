import { chromium } from '@playwright/test'
import { readFile, writeFile } from 'node:fs/promises'
import { resume } from '../src/data/resume.js'

const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  const esc = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  await page.setContent(`<style>body{margin:0;background:#080b0f;color:#e8e3d8;font-family:Arial,sans-serif}main{padding:80px}p{color:#c9ff4a;font:22px monospace;text-transform:uppercase;letter-spacing:3px}h1{font-size:100px;line-height:1.05;letter-spacing:-5px;max-width:1000px;margin:60px 0}footer{border-top:1px solid #e8e3d84d;padding-top:30px;font:24px monospace;color:#9ea5ad}</style><main><p>${esc(resume.person.role)}</p><h1>${esc(resume.person.name)}</h1><footer>${esc(new URL(resume.site.url).hostname)}</footer></main>`)
  await page.screenshot({ path: 'public/og-image.png' })
  const svg = await readFile('public/favicon.svg', 'utf8')
  for (const [size, filename] of [[16, 'favicon-16.png'], [32, 'favicon-32.png'], [180, 'apple-touch-icon.png']]) {
    await page.setViewportSize({ width: size, height: size })
    await page.setContent(`<style>body{margin:0}svg{display:block;width:100%;height:100%}</style>${svg}`)
    await page.screenshot({ path: `public/${filename}`, omitBackground: true })
  }
  const png = await readFile('public/favicon-32.png')
  const header = Buffer.alloc(22)
  header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4)
  header[6] = 32; header[7] = 32
  header.writeUInt16LE(1, 10); header.writeUInt16LE(32, 12)
  header.writeUInt32LE(png.length, 14); header.writeUInt32LE(22, 18)
  await writeFile('public/favicon.ico', Buffer.concat([header, png]))
  console.log('Generated PNG social image and favicon set from portfolio data and favicon.svg.')
} finally { await browser.close() }
