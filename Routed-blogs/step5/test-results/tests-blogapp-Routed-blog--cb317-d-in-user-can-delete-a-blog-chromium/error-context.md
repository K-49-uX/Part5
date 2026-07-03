# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\blogapp.spec.js >> Routed blog app >> a logged in user can delete a blog
- Location: tests\blogapp.spec.js:62:3

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('button:has-text("remove")')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e4]:
    - link "blogs" [ref=e5] [cursor=pointer]:
      - /url: /
    - text: "|"
    - link "create" [ref=e6] [cursor=pointer]:
      - /url: /create
    - generic [ref=e7]:
      - text: Test User logged in
      - button "logout" [ref=e8]
  - generic [ref=e9]: loading...
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test')
  2  | 
  3  | test.describe('Routed blog app', () => {
  4  |   test.beforeEach(async ({ page, request }) => {
  5  |     await request.post('http://localhost:3003/api/testing/reset')
  6  |     await request.post('http://localhost:3003/api/users', { data: { name: 'Test User', username: 'test', password: 'password' } })
  7  |     await page.goto('/')
  8  |   })
  9  | 
  10 |   const login = async (page) => {
  11 |     await page.click('text=login')
  12 |     await page.fill('input[name="Username"]', 'test')
  13 |     await page.fill('input[name="Password"]', 'password')
  14 |     await page.click('button:has-text("login")')
  15 |     await expect(page.locator('text=Test User logged in')).toBeVisible()
  16 |   }
  17 | 
  18 |   const createBlog = async (page, title = 'E2E Blog') => {
  19 |     await page.click('text=create')
  20 |     await page.fill('input[name="Title"]', title)
  21 |     await page.fill('input[name="Author"]', 'E2E')
  22 |     await page.fill('input[name="Url"]', 'http://example.com')
  23 |     await page.click('button:has-text("create")')
  24 |     const createdBlog = page.locator('.blog', { hasText: title }).last()
  25 |     await expect(createdBlog).toBeVisible()
  26 |     return createdBlog
  27 |   }
  28 | 
  29 |   test('login succeeds with correct credentials', async ({ page }) => {
  30 |     await login(page)
  31 |   })
  32 | 
  33 |   test('login fails with wrong credentials', async ({ page }) => {
  34 |     await page.click('text=login')
  35 |     await page.fill('input[name="Username"]', 'test')
  36 |     await page.fill('input[name="Password"]', 'wrong')
  37 |     await page.click('button:has-text("login")')
  38 |     await expect(page.locator('text=wrong credentials')).toBeVisible()
  39 |   })
  40 | 
  41 |   test('a logged in user can create a blog', async ({ page }) => {
  42 |     await login(page)
  43 |     await createBlog(page)
  44 |   })
  45 | 
  46 |   test('a logged in user can like blogs', async ({ page, request }) => {
  47 |     await login(page)
  48 |     await createBlog(page, 'Liked Blog')
  49 | 
  50 |     const blog = page.locator('.blog', { hasText: 'Liked Blog' }).last()
  51 |     await expect(blog).toBeVisible()
  52 |     await blog.locator('a').click()
  53 |     await expect(page.locator('text=likes')).toBeVisible()
  54 |     await page.click('button:has-text("like")')
  55 | 
  56 |     const res = await request.get('http://localhost:3003/api/blogs')
  57 |     const blogs = await res.json()
  58 |     const created = blogs.find(b => b.title === 'Liked Blog')
  59 |     expect(created.likes).toBeGreaterThanOrEqual(1)
  60 |   })
  61 | 
  62 |   test('a logged in user can delete a blog', async ({ page }) => {
  63 |     await login(page)
  64 |     await createBlog(page, 'Deleted Blog')
  65 | 
  66 |     await page.locator('.blog', { hasText: 'Deleted Blog' }).last().locator('a').click()
  67 |     page.once('dialog', d => d.accept())
> 68 |     await page.click('button:has-text("remove")')
     |                ^ Error: page.click: Test timeout of 30000ms exceeded.
  69 |     await expect(page.locator('.blog', { hasText: 'Deleted Blog' })).toHaveCount(0)
  70 |   })
  71 | })
  72 | 
```