import { test, expect } from '@playwright/test'

test.describe('AXIOM Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('page loads and shows AXIOM brand', async ({ page }) => {
    await expect(page.getByText('AXIOM')).toBeVisible()
    await expect(page.getByText('Climate OS')).toBeVisible()
  })

  test('KPI cards render 6 metrics', async ({ page }) => {
    const cards = page.locator('section').first().locator('[class*="glass-panel"]')
    await expect(cards).toHaveCount(6, { timeout: 8000 })
  })

  test('nav tabs switch sections', async ({ page }) => {
    await page.getByRole('button', { name: 'Carbon' }).click()
    await expect(page.getByText('Carbon Reduction Trends')).toBeVisible()

    await page.getByRole('button', { name: 'Reports' }).click()
    await expect(page.getByText('Risk Assessment')).toBeVisible({ timeout: 5000 })
  })

  test('search modal opens and closes', async ({ page }) => {
    await page.getByRole('button', { name: 'Search' }).first().click()
    await expect(page.getByRole('dialog', { name: 'Search ecosystems' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog', { name: 'Search ecosystems' })).not.toBeVisible()
  })

  test('notification drawer opens', async ({ page }) => {
    await page.getByRole('button', { name: 'Notifications' }).click()
    await expect(page.getByText('CRITICAL')).toBeVisible({ timeout: 5000 })
  })

  test('mobile nav is visible on small screen', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    const mobileNav = page.locator('nav').last()
    await expect(mobileNav).toBeVisible()
  })

  test('map zoom buttons have accessible labels', async ({ page }) => {
    await expect(page.getByRole('button', { name: 'Zoom in' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Zoom out' })).toBeVisible()
  })
})
