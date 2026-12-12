import { chromium } from '@playwright/test'
import { mkdir, writeFile, readFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const base = 'http://127.0.0.1:4173'
const browser = await chromium.launch({ channel: 'chrome', headless: true })
await mkdir('artifacts', { recursive: true })
const errors = []
const results = []
try {
  for (const width of [320, 360, 375, 390, 414, 768, 1024, 1280, 1536]) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, isMobile: width < 768, hasTouch: width < 768 })
    const page = await context.newPage()
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()) })
    await page.goto(base)
    await page.waitForTimeout(1100)
    const height = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < height; y += 650) {
      await page.evaluate(y => scrollTo({ top: y, behavior: 'instant' }), y)
      await page.waitForTimeout(160)
    }
    await page.waitForTimeout(750)
    const unrevealed = await page.locator('[data-reveal]').evaluateAll(nodes => nodes.filter(el => Number(getComputedStyle(el).opacity) < 0.99).map(el => el.textContent.slice(0, 80)))
    assert.deepEqual(unrevealed, [], `Unrevealed content at ${width}`)
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `Overflow at ${width}`)
    const badLabels = await page.locator('[aria-labelledby]').evaluateAll(nodes => nodes.filter(el => !document.getElementById(el.getAttribute('aria-labelledby'))).map(el => el.outerHTML.slice(0, 150)))
    assert.deepEqual(badLabels, [], `Broken section label at ${width}`)
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
    await page.waitForTimeout(400)
    await page.screenshot({ path: `artifacts/portfolio-${width}.png`, fullPage: true })
    if (width < 1024) {
      await page.getByRole('button', { name: 'Open menu' }).click()
      assert.equal(await page.evaluate(() => document.body.style.overflow), 'hidden')
      await page.keyboard.press('Shift+Tab')
      assert.equal(await page.evaluate(() => document.activeElement.getAttribute('aria-controls')), 'mobile-navigation')
      await page.keyboard.press('Escape')
      await page.waitForTimeout(300)
      assert.equal(await page.locator('#mobile-navigation').count(), 0)
      assert.equal(await page.evaluate(() => document.getElementById('main-content').inert), false)
      await page.getByRole('button', { name: 'Open menu' }).click()
      await page.locator('#mobile-navigation').getByRole('link', { name: 'Projects' }).click()
      await page.waitForTimeout(500)
      assert.equal(await page.locator('#mobile-navigation').count(), 0)
    }
    results.push({ width, overflow: false, labels: 'pass', mobileMenu: width < 1024 ? 'pass' : 'desktop' })
    await context.close()
  }
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
  page.on('pageerror', e => errors.push(e.message))
  await page.goto(base)
  await page.locator('#contact').scrollIntoViewIfNeeded()
  await page.waitForTimeout(900)
  let submitted = 0
  let fail = true
  await page.route('https://formspree.io/f/meakalyz', async route => {
    submitted++
    assert.equal(route.request().method(), 'POST')
    await route.fulfill({ status: fail ? 422 : 200, contentType: 'application/json', body: fail ? '{"errors":[{"message":"Test failure"}]}' : '{"ok":true}' })
  })
  await page.getByRole('button', { name: 'Send message' }).click()
  assert.equal(submitted, 0, 'Empty form should not submit')
  await page.getByLabel('Name', { exact: true }).fill('Portfolio verification')
  await page.getByLabel('Email', { exact: true }).fill('invalid-email')
  await page.getByLabel('Message', { exact: true }).fill('This is a local intercepted verification, not a real submission.')
  await page.getByRole('button', { name: 'Send message' }).click()
  assert.equal(submitted, 0, 'Invalid email should not submit')
  await page.getByLabel('Email', { exact: true }).fill('verification@example.com')
  await page.getByRole('button', { name: 'Send message' }).click()
  await page.getByRole('status').getByText(/could not be sent/).waitFor()
  assert.equal(await page.getByLabel('Name', { exact: true }).inputValue(), 'Portfolio verification')
  fail = false
  await page.getByRole('button', { name: 'Send message' }).click()
  await page.getByRole('status').getByText(/Message sent/).waitFor()
  assert.equal(submitted, 2)
  assert.equal(await page.getByLabel('Name', { exact: true }).inputValue(), '')
  await page.screenshot({ path: 'artifacts/contact-success.png' })
  await page.close()
  const reduced = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: 1280, height: 900 } })
  reduced.on('pageerror', e => errors.push(e.message))
  reduced.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
  await reduced.goto(base)
  await reduced.waitForTimeout(1000)
  assert.equal(await reduced.locator('.cursor-glow').count(), 0)
  assert.equal(await reduced.locator('#root > div > div').first().evaluate(el => getComputedStyle(el).transform), 'none')
  await reduced.screenshot({ path: 'artifacts/reduced-motion.png' })
  const noJs = await browser.newPage({ javaScriptEnabled: false })
  await noJs.goto(base)
  assert.match(await noJs.locator('main').innerText(), /PixelPrompt Official/)
  assert.equal(await noJs.locator('#hero-title span span').first().evaluate(el => getComputedStyle(el).opacity), '1')
  const html = await readFile('dist/index.html', 'utf8')
  for (const value of ['PixelPrompt Official', 'application/ld+json', 'rel="canonical"', 'og:image', 'twitter:card']) assert.ok(html.includes(value), `Missing prerendered ${value}`)
  assert.deepEqual(errors, [], 'Browser errors')
  await writeFile('artifacts/verification.json', JSON.stringify({ results, form: 'validation, intercepted error and success passed; no live submission sent', reducedMotion: 'pass', noJavaScript: 'pass', errors }, null, 2))
  console.log(JSON.stringify({ results, form: 'pass (intercepted)', reducedMotion: 'pass', noJavaScript: 'pass', errors }, null, 2))
} finally { await browser.close() }
