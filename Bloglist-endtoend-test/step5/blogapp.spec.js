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

  test('the owner can delete their blog', async ({ page }) => {
    await page.click('button:has-text("create new blog")')
    await page.fill('input[name="Title"]', 'Deletable blog')
    await page.fill('input[name="Author"]', 'Matti Luukkainen')
    await page.fill('input[name="Url"]', 'http://example.com/delete')
    await page.click('form button[type="submit"]')
    const blog = page.locator('.blog', { hasText: 'Deletable blog' }).last()
    await blog.locator('button:has-text("view")').click()
    page.once('dialog', dialog => dialog.accept())
    await Promise.all([
      blog.locator('button:has-text("remove")').click(),
      page.waitForResponse(resp => resp.url().includes('/api/blogs') && resp.status() >= 200 && resp.status() < 300)
    ])
    await expect(page.locator('.blog', { hasText: 'Deletable blog' })).toHaveCount(0)
  })
})
