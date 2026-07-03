const { test, expect } = require('@playwright/test')

test.describe('Blog app', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })
    await page.goto('/')
    await page.fill('input[name="Username"]', 'mluukkai')
    await page.fill('input[name="Password"]', 'salainen')
    await page.click('button:has-text("login")')
    await expect(page.locator('text=Matti Luukkainen logged in')).toBeVisible()
  })

  test('a new blog can be created', async ({ page }) => {
    await page.click('button:has-text("create new blog")')
    await page.fill('input[name="Title"]', 'E2E testing with Playwright')
    await page.fill('input[name="Author"]', 'Test Author')
    await page.fill('input[name="Url"]', 'http://example.com/e2e')
    await page.click('form button[type="submit"]')
    await expect(page.locator('.notification')).toContainText('a new blog E2E testing with Playwright by Test Author added')
    await expect(page.locator('.blog', { hasText: 'E2E testing with Playwright' }).first()).toBeVisible()
  })
})
