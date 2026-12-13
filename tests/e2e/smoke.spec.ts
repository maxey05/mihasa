import { expect, test } from '@playwright/test'

test('home page shows the Mihasa wordmark', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Mihasa' })).toBeVisible()
})
