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
    await request.post('http://localhost:3003/api/users', {
      data: {
        name: 'Other User',
        username: 'other',
        password: 'password'
      }
    })
    await page.goto('/')
    await page.fill('input[name="Username"]', 'mluukkai')
    await page.fill('input[name="Password"]', 'salainen')
    await page.click('button:has-text("login")')
    await expect(page.locator('text=Matti Luukkainen logged in')).toBeVisible()
    await page.click('button:has-text("create new blog")')
    await page.fill('input[name="Title"]', 'Owner blog')
    await page.fill('input[name="Author"]', 'Matti Luukkainen')
    await page.fill('input[name="Url"]', 'http://example.com/owner')
    await page.click('form button[type="submit"]')
    await page.click('button:has-text("logout")')
  })

  test('only the creator sees the remove button', async ({ page }) => {
    await page.fill('input[name="Username"]', 'other')
    await page.fill('input[name="Password"]', 'password')
    await page.click('button:has-text("login")')
    await expect(page.locator('text=Other User logged in')).toBeVisible()
    await page.locator('.blog', { hasText: 'Owner blog' }).locator('button:has-text("view")').click()
    await expect(page.locator('button:has-text("remove")')).toHaveCount(0)
  })
})
