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

  test('a blog can be liked', async ({ page, request }) => {
    await page.click('button:has-text("create new blog")')
    await page.fill('input[name="Title"]', 'Likeable blog')
    await page.fill('input[name="Author"]', 'Author')
    await page.fill('input[name="Url"]', 'http://example.com')
    await page.click('form button[type="submit"]')
    const blog = page.locator('.blog', { hasText: 'Likeable blog' }).last()
    await blog.locator('button:has-text("view")').click()
    await expect(blog.locator('text=likes 0')).toBeVisible()
    await Promise.all([
      blog.locator('button:has-text("like")').click(),
      page.waitForResponse(resp => resp.url().includes('/api/blogs/') && resp.status() === 200)
    ])

    const res = await request.get('http://localhost:3003/api/blogs')
    const blogs = await res.json()
    const created = blogs.find(b => b.title === 'Likeable blog')
    expect(created).toBeDefined()
    expect(created.likes).toBe(1)
  })
})
