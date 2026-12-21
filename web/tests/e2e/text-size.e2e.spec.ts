import { test, expect } from '@playwright/test'

test('site tools and reflow across public pages', async ({ page }) => {
  test.setTimeout(120000)
  const base = 'http://127.0.0.1:3000'
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto(base)
  const tools = page.locator('aside[aria-label="Site tools"]')
  await expect(tools.getByRole('button')).toHaveCount(2)
  await expect(tools.getByRole('button', { name: 'Search' })).toHaveCount(0)
  const arrow = tools.getByRole('button', { name: 'Back to top' })
  const settings = tools.getByRole('button', { name: 'Text size' })
  await expect(arrow).toBeHidden()
  await page.mouse.wheel(0, 600)
  await expect(arrow).toBeVisible()
  expect((await arrow.boundingBox())!.y).toBeGreaterThan((await settings.boundingBox())!.y)
  await arrow.click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
  await expect(arrow).toBeHidden()
  const popup = page.getByRole('dialog')
  async function checkPlacement(button: typeof settings) {
    const icon = (await button.boundingBox())!
    await button.click()
    await expect
      .poll(async () => {
        const box = await popup.boundingBox()
        return (
          !!box &&
          box.x >= 0 &&
          box.x + box.width < icon.x &&
          Math.abs(box.y + box.height - icon.y - icon.height) < 2
        )
      })
      .toBe(true)
  }
  await checkPlacement(settings)
  await expect(popup.locator('output')).toHaveText('110%')
  await expect(page.locator('html')).toHaveCSS('font-size', '17.6px')
  await popup.getByRole('button', { name: 'A−' }).click()
  await popup.getByRole('button', { name: 'Reset' }).click()
  await expect(popup.locator('output')).toHaveText('110%')
  for (let i = 0; i < 4; i++) await page.getByRole('button', { name: 'A+', exact: true }).click()
  await expect(page.locator('html')).toHaveCSS('font-size', '24px')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Toggle menu' })).toBeVisible()
  await page.setViewportSize({ width: 320, height: 640 })
  await tools.getByRole('button', { name: 'Site tools' }).click()
  await checkPlacement(tools.getByRole('button', { name: 'Support' }))
  await expect(page.getByRole('dialog', { name: 'Support' })).toBeVisible()
  await popup.getByRole('heading').click()
  await expect(popup).toBeVisible()
  for (const link of await popup.getByRole('link').all()) {
    await expect(link.locator('svg')).toHaveCount(1)
    await expect(link).toHaveCSS('text-decoration-line', 'none')
  }
  await page.mouse.click(5, 5)
  await expect(popup).toBeHidden()
  for (const route of [
    '/',
    '/give',
    '/about',
    '/community',
    '/events',
    '/sermons',
    '/radio',
    '/search',
    '/?lang=sw',
  ]) {
    await page.goto(base + route, { waitUntil: 'domcontentloaded' })
    await expect(page.locator('html')).toHaveCSS('font-size', '24px', { timeout: 10000 })
    await expect(page.locator('main')).toBeVisible()
    for (const width of [320, 375, 640, 768, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 800 })
      for (const scale of [80, 100, 110, 150]) {
        const overflow = await page.evaluate((scale) => {
          document.documentElement.style.fontSize = scale + '%'
          return [
            ...document.querySelectorAll<HTMLElement>(
              'body,header,header>div,main,footer,main section,main .container,main button:not(.sr-only),main form,footer .container',
            ),
          ]
            .filter(
              (el) =>
                el.scrollWidth > el.clientWidth + 2 &&
                el.clientWidth > 0 &&
                getComputedStyle(el).overflowX !== 'auto',
            )
            .map((el) => [el.tagName, el.className.slice(0, 32), el.scrollWidth - el.clientWidth])
        }, scale)
        expect.soft(overflow, route + ' ' + width + ' ' + scale).toEqual([])
      }
    }
  }
})
