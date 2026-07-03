const { test, expect } = require('@playwright/test')

test.describe('Routed blog app', () => {
  test.beforeEach(async ({ page, request }) => {
    await request.post('http://localhost:3003/api/testing/reset')
    await request.post('http://localhost:3003/api/users', { data: { name: 'Test User', username: 'test', password: 'password' } })
    await page.goto('/')
  })

  const login = async (page) => {
    await page.click('text=login')
    await page.fill('input[name="Username"]', 'test')
    await page.fill('input[name="Password"]', 'password')
    await page.click('button:has-text("login")')
    await expect(page.locator('text=Test User logged in')).toBeVisible()
  }

  const createBlog = async (page, title = 'E2E Blog') => {
    await page.click('text=create')
    await page.fill('input[name="Title"]', title)
    await page.fill('input[name="Author"]', 'E2E')
    await page.fill('input[name="Url"]', 'http://example.com')
    await page.click('button:has-text("create")')
    const createdBlog = page.locator('.blog', { hasText: title }).last()
    await expect(createdBlog).toBeVisible()
    return createdBlog
  }

  test('login succeeds with correct credentials', async ({ page }) => {
    await login(page)
  })

  test('login fails with wrong credentials', async ({ page }) => {
    await page.click('text=login')
    await page.fill('input[name="Username"]', 'test')
    await page.fill('input[name="Password"]', 'wrong')
    await page.click('button:has-text("login")')
    await expect(page.locator('text=wrong credentials')).toBeVisible()
  })

  test('a logged in user can create a blog', async ({ page }) => {
    await login(page)
    await createBlog(page)
  })

  test('a logged in user can like blogs', async ({ page, request }) => {
    await login(page)
    await createBlog(page, 'Liked Blog')

    const blog = page.locator('.blog', { hasText: 'Liked Blog' }).last()
    await expect(blog).toBeVisible()
    await blog.locator('a').click()
    await expect(page.locator('text=likes')).toBeVisible()
    await page.click('button:has-text("like")')

    const res = await request.get('http://localhost:3003/api/blogs')
    const blogs = await res.json()
    const created = blogs.find(b => b.title === 'Liked Blog')
    expect(created.likes).toBeGreaterThanOrEqual(1)
  })

  test('a logged in user can delete a blog', async ({ page }) => {
    await login(page)
    await createBlog(page, 'Deleted Blog')

    await page.locator('.blog', { hasText: 'Deleted Blog' }).last().locator('a').click()
    page.once('dialog', d => d.accept())
    await page.click('button:has-text("remove")')
    await expect(page.locator('.blog', { hasText: 'Deleted Blog' })).toHaveCount(0)
  })
})
