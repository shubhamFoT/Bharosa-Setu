import { test, expect, type Page } from '@playwright/test'
import { resolve } from 'node:path'
const click = (page: Page, name: string) =>
  page.getByRole('button', { name, exact: true }).first().click()
const errors = new WeakMap<Page, string[]>()
test.beforeEach(async ({ page }) => {
  const logs: string[] = []
  errors.set(page, logs)
  page.on('pageerror', (e) => logs.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') logs.push(m.text())
  })
  const root =
    '/' + (process.env.GITHUB_REPOSITORY?.split('/')[1] || 'Bharosa-Setu') + '/'
  await page.route('**/*', (route) => {
    const path = new URL(route.request().url()).pathname
    if (!path.startsWith(root)) return route.abort()
    return route.fulfill({
      path: resolve('dist', path.slice(root.length) || 'index.html'),
    })
  })
  await page.goto('https://demo.test' + root)
  await expect(page.locator('h1')).toContainText('Aarav')
})
test.afterEach(async ({ page }) => expect(errors.get(page)).toEqual([]))
for (const width of [390, 768, 1440])
  test('layout ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 1000 })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(800)
    await page.screenshot({
      path: 'docs/screenshots/dashboard-' + width + '.png',
      fullPage: width === 1440,
    })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width)
  })
test('guided journey can restart, skip and finish', async ({ page }) => {
  await click(page, 'Start Guided Demo')
  await click(page, 'Next')
  await click(page, 'Previous')
  await click(page, 'Restart demo')
  for (let i = 0; i < 18; i++) {
    await expect(page.locator('.guide')).toContainText(i + 1 + ' / 18')
    if (i === 4) {
      await page.locator('#callback input').check()
      await click(page, 'Request callback')
    }
    if (i === 6) {
      await click(page, 'Remind me on 14 Dec')
      await click(page, 'Request insurer support')
    }
    if (i === 8) {
      await expect(page.getByRole('button', { name: 'Next' })).toBeDisabled()
      await page.getByRole('checkbox').check()
      await click(page, 'स्वीकार करें')
    }
    if (i === 9) await page.screenshot({ path: 'docs/screenshots/papa.png' })
    if (i === 13)
      await expect(page.locator('main')).toContainText('Setu Assist')
    if (i === 12 || i === 13 || i === 14 || i === 16)
      await expect(page.locator('.meter')).toContainText(i < 14 ? '75' : '85')
    await click(page, i === 17 ? 'Finish' : 'Next')
  }
  await click(page, 'Start Guided Demo')
  await click(page, 'Skip demo')
  await expect(page.locator('.meter')).toContainText('65')
})
test('manual family consent, Hindi practice and revoke', async ({ page }) => {
  await click(page, 'Family Passport')
  await page.getByText('Policy & nominee').click()
  await page.getByText('Document location').click()
  await click(page, 'Create invitation')
  await click(page, 'Family View')
  await expect(page.locator('main')).not.toContainText('BS-')
  await page.getByRole('checkbox').check()
  await click(page, 'स्वीकार करें')
  await expect(page.locator('main')).toContainText('नमस्ते राजेश जी')
  await expect(page.locator('main')).not.toContainText('30,000')
  await expect(page.locator('main')).not.toContainText('60,000')
  for (const n of [
    'क्लेम करने का अभ्यास करें',
    'अभ्यास शुरू करें',
    'सेवा मेनू खोलें',
    'क्लेम',
    'बैंक विवरण',
  ])
    await click(page, n)
  await expect(page.locator('.meter')).toContainText('75')
  await click(page, 'मृत्यु प्रमाण पत्र')
  await click(page, 'अभ्यास पूरा करें')
  await expect(page.locator('main')).toContainText('1/2')
  await click(page, 'मेरा डैशबोर्ड')
  await expect(page.locator('.meter')).toContainText('85')
  await click(page, 'Privacy & consent')
  await click(page, 'Revoke invitation')
  await click(page, 'Family View')
  await expect(page.locator('main')).toContainText('सक्रिय निमंत्रण नहीं')
})
test('retries never farm points', async ({ page }) => {
  await click(page, 'Claim rehearsal')
  for (const name of ['Begin practice', 'Practise again']) {
    await click(page, name)
    await click(page, 'Open service menu')
    await click(page, 'Pay premium')
    await expect(page.locator('.meter')).toContainText(
      name === 'Begin practice' ? '65' : '85',
    )
    await click(page, 'Claims')
    await click(page, 'Death certificate')
    await click(page, 'Complete practice')
    await expect(page.locator('.meter')).toContainText('85')
  }
})
test('privacy, language, dark mode, refresh and reset', async ({ page }) => {
  await click(page, 'Privacy & consent')
  await page.getByRole('checkbox').uncheck()
  await click(page, 'Language')
  await click(page, 'Dark mode')
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('lang', 'hi')
  await expect(page.locator('html')).toHaveClass(/dark/)
  await expect(page.getByRole('checkbox')).not.toBeChecked()
  page.once('dialog', (d) => d.accept())
  await click(page, 'डेमो रीसेट')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('.meter')).toContainText('65')
})
test('pilot separates actuals and safe economics', async ({ page }) => {
  await click(page, 'Pilot Analytics')
  await expect(page.locator('main')).toContainText('+10 pp')
  await page
    .getByRole('spinbutton', { name: 'Intervention %', exact: true })
    .first()
    .fill('45')
  await expect(page.locator('main')).toContainText('N/A')
  await expect(page.getByPlaceholder('—').first()).toHaveValue('')
})
test('mobile navigation and both languages', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await click(page, 'Premium')
  await click(page, 'Remind me on 14 Dec')
  await click(page, 'Prepare')
  await click(page, 'More')
  await click(page, 'Privacy & consent')
  await click(page, 'Home')
  await click(page, 'Language')
  await expect(page.locator('main')).toContainText('नमस्ते')
  await page.screenshot({ path: 'docs/screenshots/mobile-hi.png' })
  await click(page, 'Dark mode')
  for (const path of [
    'runway',
    'cover',
    'start',
    'track',
    'passport',
    'score',
    'practice',
    'privacy',
    'pilot',
    'assist',
    'profile',
  ]) {
    await page.evaluate((path) => (location.hash = '/' + path), path)
    await page.waitForTimeout(150)
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(390)
  }
})
test('GitHub Pages subdirectory deep link and image', async ({ page }) => {
  await click(page, 'View breakdown')
  await page.reload()
  await expect(page.locator('main')).toContainText('Policy understanding')
  await click(page, 'My Dashboard')
  await expect
    .poll(() =>
      page
        .locator('.hero img')
        .evaluate((e: HTMLImageElement) => e.naturalWidth),
    )
    .toBeGreaterThan(0)
})
test('consented lead, payment and support remain distinct', async ({
  page,
}) => {
  await click(page, 'Explore cover')
  await click(page, 'Start exploring')
  await expect(page.locator('#calc')).toContainText('4 months')
  await click(page, 'Compare cover')
  await click(page, 'Explore with Pehla Kavach')
  await expect(
    page.getByRole('button', { name: 'Request callback' }),
  ).toBeDisabled()
  await page.locator('#callback input').check()
  await click(page, 'Request callback')
  await expect(page.locator('#callback')).toContainText('No policy issued')
  await click(page, 'Keep cover on track')
  await click(page, 'Remind me on 14 Dec')
  await click(page, 'Request insurer support')
  await click(page, 'Simulate on-time payment')
  await click(page, 'My Dashboard')
  await expect(page.locator('.meter')).toContainText('65')
  await expect(page.locator('#retain')).toContainText('Paid in simulation')
})
test('onboarding stays outside family score and profile state is isolated', async ({
  page,
}) => {
  await click(page, 'Pehla Kavach')
  await click(page, 'Paying premiums as required')
  await page.getByText('I reviewed the sheet', { exact: false }).click()
  await click(page, 'Complete simulated onboarding')
  await expect(page.locator('main')).toContainText('DEMO-')
  await click(page, 'My Dashboard')
  await expect(page.locator('.meter')).toContainText('65')
  await click(page, 'Demo profiles')
  await click(page, 'Switch profile')
  await expect(page.locator('h1')).toContainText('Diya')
  await click(page, 'Pehla Kavach')
  await expect(page.locator('main')).not.toContainText('DEMO-')
})
test('standalone file opens without an HTTP server', async ({ browser }) => {
  const { pathToFileURL } = await import('node:url')
  const offline = await browser.newPage()
  const remote: string[] = []
  offline.on('request', (r) => {
    if (r.url().startsWith('http')) remote.push(r.url())
  })
  await offline.goto(pathToFileURL(resolve('dist/Bharosa-Setu.html')).href)
  await expect(offline.locator('h1')).toContainText('Aarav')
  expect(
    await offline
      .locator('img')
      .evaluate((img: HTMLImageElement) => img.naturalWidth),
  ).toBeGreaterThan(0)
  await click(offline, 'View breakdown')
  await expect(offline.locator('main')).toContainText('Policy understanding')
  expect(remote).toEqual([])
  await offline.close()
})
