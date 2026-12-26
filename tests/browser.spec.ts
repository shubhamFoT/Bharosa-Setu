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
      path: 'test-results/layout-' + width + '.png',
      fullPage: width === 1440,
    })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width)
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
  await expect(page.locator('main')).toContainText('Not started')
})
test('pilot separates actuals and safe economics', async ({ page }) => {
  await click(page, 'Pilot Analytics')
  await expect(page.locator('main')).toContainText('10 pp')
  await page
    .getByRole('spinbutton', { name: 'Intervention successes', exact: true })
    .first()
    .fill('45')
  await expect(page.locator('main')).toContainText('N/A')
  await expect(page.locator('main')).toContainText('No measured results')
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
  await page.screenshot({ path: 'test-results/mobile-hi.png' })
  await click(page, 'Dark mode')
  for (const path of [
    'runway',
    'cover',
    'start',
    'track',
    'passport',
    'annual',
    'discovery',
    'plan',
    'research',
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
  await click(page, 'Annual Family Check')
  await page.reload()
  await expect(page.locator('main')).toContainText('Can the nominee')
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
  await expect(page.locator('main')).toContainText('Not started')
  await click(page, 'Keep cover on track')
  await expect(page.locator('main')).toContainText('Paid in simulation')
})
test('onboarding stays outside family practice and profile state is isolated', async ({
  page,
}) => {
  await click(page, 'Pehla Kavach')
  await click(page, 'Paying premiums as required')
  await page.getByText('I reviewed the sheet', { exact: false }).click()
  await click(page, 'Complete simulated onboarding')
  await expect(page.locator('main')).toContainText('DEMO-')
  await click(page, 'My Dashboard')
  await expect(page.locator('main')).toContainText('Not started')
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
  await click(offline, 'Annual Family Check')
  await expect(offline.locator('main')).toContainText('Can the nominee')
  expect(remote).toEqual([])
  await offline.close()
})
async function route(p: Page, path: string) {
  await p.evaluate((x) => (location.hash = '/' + x), path)
  await p.waitForTimeout(220)
}
async function shot(p: Page, name: string) {
  await p.evaluate(() => window.scrollTo(0, 0))
  await p.waitForTimeout(300)
  return p.screenshot({ path: 'docs/screenshots/' + name + '.png' })
}
test('guided journey', async ({ page }) => {
  await click(page, 'Start Guided Demo')
  await click(page, 'Next')
  await click(page, 'Previous')
  await click(page, 'Restart demo')
  for (let i = 0; i < 15; i++) {
    if (i === 4) {
      await page.getByRole('checkbox').check()
      await click(page, 'स्वीकार करें')
    }
    await click(page, i === 14 ? 'Finish' : 'Next')
  }
  await click(page, 'Start Guided Demo')
  await click(page, 'Skip demo')
})
test('parent decline and pause', async ({ page }) => {
  await route(page, 'invite')
  await click(page, 'Invite & switch roles')
  await click(page, 'Language')
  await click(page, 'Remind me later')
  await click(page, 'Reopen invitation')
  await click(page, 'Decline')
  await expect(page.locator('main')).toContainText('No active')
})
test('issued plan nominee confirmation and withdrawal', async ({ page }) => {
  await route(page, 'plan')
  await click(page, 'Designated family folder')
  await click(page, 'Invite Papa')
  await click(page, 'Invite & switch roles')
  await click(page, 'Language')
  await page.getByRole('checkbox').check()
  await click(page, 'Accept invitation')
  await expect(page.locator('main')).not.toContainText('30,000')
  await click(page, 'I agree and can retrieve this copy myself')
  await click(page, 'Stop sharing')
  await expect(page.locator('main')).not.toContainText('BS-')
})
test('assessment has no assistance', async ({ page }) => {
  await click(page, 'Pilot Analytics')
  await click(page, 'Control · Test')
  await expect(page.locator('main')).toContainText('Independent test')
  await expect(page.getByText('Hint', { exact: true })).toHaveCount(0)
})
test('research starts empty and deletes', async ({ page }) => {
  await route(page, 'research')
  await expect(page.locator('main')).toContainText('CSV · 0')
  await page.getByRole('checkbox').check()
  for (const field of await page.locator('select').all())
    await field.selectOption({ index: 1 })
  await click(page, 'Save response')
  await click(page, 'Delete')
  await expect(page.locator('main')).toContainText('CSV · 0')
})
test('equal quote conditions and one request', async ({ page }) => {
  await route(page, 'discovery')
  const options = await page.locator('.three').innerText()
  await click(page, 'Standard')
  expect(await page.locator('.three').innerText()).toBe(options)
  await page.getByRole('checkbox').check()
  await click(page, 'Request quote')
  await expect(
    page.getByRole('button', { name: 'Request quote' }),
  ).toBeDisabled()
})
test('annual review saves', async ({ page }) => {
  await route(page, 'annual')
  for (const b of await page
    .getByRole('button', { name: 'No', exact: true })
    .all())
    await b.click()
  await click(page, 'Save check')
  await expect(page.locator('main')).toContainText('Saved')
})
test('competition captures and manual independent session', async ({
  page: p,
}) => {
  await shot(p, '01_homepage')
  await click(p, 'Start a practice session')
  await shot(p, '02_family_safety_drill')
  await route(p, 'annual')
  await shot(p, '07_annual_family_check')
  await route(p, 'pilot')
  await shot(p, '08_business_analytics')
  await route(p, '')
  await p.setViewportSize({ width: 390, height: 844 })
  await shot(p, '09_mobile_dashboard')
  await route(p, 'invite')
  await click(p, 'Invite & switch roles')
  const images = [await shot(p, '10_parent_invitation')]
  await p.getByRole('checkbox').check()
  await click(p, 'स्वीकार करें')
  await shot(p, '03_hindi_parent_interface')
  await click(p, 'Language')
  await click(p, 'Start practice')
  await click(p, 'Begin drill')
  await click(p, 'Life policy.pdf')
  images.push(await shot(p, '04_sample_policy_retrieval'))
  await click(p, '4172')
  await click(p, 'Claims')
  await p.getByLabel('Reference').fill('4172')
  await click(p, 'Check reference')
  await shot(p, '05_practice_claim')
  await click(p, 'Start practice claim')
  await expect(p.locator('main')).toContainText('Completed independently')
  images.push(await shot(p, '06_independent_completion'))
  await p.setViewportSize({ width: 1920, height: 1080 })
  await p.setContent(
    '<body style="margin:0;display:flex;align-items:center;justify-content:space-evenly;background:#eef4ff;height:100vh">' +
      images
        .map(
          (img, i) =>
            '<div style="font:bold 32px sans-serif;color:#15296c;text-align:center">' +
            [
              '01   Invite Papa',
              '02   Find the policy',
              '03   Start practice claim',
            ][i] +
            '<br><img style="margin-top:24px;height:920px;border-radius:28px;box-shadow:0 12px 34px #15296c20" src="data:image/png;base64,' +
            img.toString('base64') +
            '"></div>',
        )
        .join('') +
      '</body>',
  )
  await p.screenshot({ path: 'docs/screenshots/11_comparison.png' })
})
