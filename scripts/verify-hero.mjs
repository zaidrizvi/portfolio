import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'

const browser = await chromium.launch({ channel: 'chrome' })
await mkdir('artifacts/hero-fit', { recursive: true })
const results = []
try {
  const page = await browser.newPage()
  for (const [width, height] of [[1920, 886], [1536, 709], [1280, 720], [1024, 600], [768, 1024], [390, 844], [320, 640]]) {
    await page.setViewportSize({ width, height })
    await page.goto('http://127.0.0.1:4173/')
    await page.waitForTimeout(1100)
    const result = await page.evaluate(() => ({
      width: innerWidth, height: innerHeight,
      heroBottom: document.querySelector('.hero-section').getBoundingClientRect().bottom,
      buttonsBottom: document.querySelector('.hero-section a[href="#projects"]').getBoundingClientRect().bottom,
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
      removedLabel: document.querySelector('.hero-section').textContent.includes('AI builder'),
    }))
    assert.equal(result.horizontalOverflow, false)
    assert.equal(result.removedLabel, false)
    // On short/narrow phones, allow natural scrolling rather than clipping content.
    if (width >= 768 || height >= 800) {
      assert.ok(result.heroBottom <= height + 1, `Hero exceeds viewport at ${width}x${height}: ${result.heroBottom}`)
      assert.ok(result.buttonsBottom <= height, `Buttons below viewport at ${width}x${height}`)
    }
    await page.screenshot({ path: `artifacts/hero-fit/${width}x${height}.png` })
    results.push(result)
  }
  await writeFile('artifacts/hero-fit/results.json', JSON.stringify(results, null, 2))
  console.log(JSON.stringify(results, null, 2))
} finally { await browser.close() }
