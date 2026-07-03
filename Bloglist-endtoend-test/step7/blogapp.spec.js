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

  test('blogs are ordered by likes descending', async ({ page, request }) => {
    // login via API to obtain token for creating blogs
    const loginRes = await request.post('http://localhost:3003/api/login', {
      data: { username: 'mluukkai', password: 'salainen' }
    })
    const token = (await loginRes.json()).token

    const createBlog = async (title, likes) => {
      await request.post('http://localhost:3003/api/blogs', {
        data: { title, author: 'Test', url: 'http://example.com', likes },
        headers: { Authorization: `Bearer ${token}` }
      })
    }

    await createBlog('Least liked', 1)
    await createBlog('Most liked', 5)
    await createBlog('Middle liked', 2)

    await page.reload()
    await page.waitForFunction(() => document.querySelectorAll('.blog').length >= 3)
    const blogTitles = await page.$$eval('.blog', blogs =>
      blogs.map(blog => blog.textContent.replace(/\s+/g, ' ').trim())
    )

    const idxMost = blogTitles.findIndex(t => t.includes('Most liked'))
    const idxMiddle = blogTitles.findIndex(t => t.includes('Middle liked'))
    const idxLeast = blogTitles.findIndex(t => t.includes('Least liked'))

    expect(idxMost).toBeGreaterThanOrEqual(0)
    expect(idxMiddle).toBeGreaterThanOrEqual(0)
    expect(idxLeast).toBeGreaterThanOrEqual(0)

    expect(idxMost).toBeLessThan(idxMiddle)
    expect(idxMiddle).toBeLessThan(idxLeast)
  })
})
