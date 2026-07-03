import { test, expect, describe } from '@playwright/test'

describe('Blog app', () => {
  test.beforeEach(async ({ page, request }) => {
    // 1. Reset database state before each test run configuration
    await request.post('http://localhost:3003/api/testing/reset')

    // 2. Create standard test user
    await request.post('http://localhost:3003/api/users', {
      data: {
        username: 'mluukkai',
        name: 'Matti Luukkainen',
        password: 'secretpassword'
      }
    })

    // 3. Open the homepage view
    await page.goto('http://localhost:5173')
  })

  test.describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      // Click the navbar link to reach the login route form page layout
      await page.getByRole('link', { name: 'login' }).click()
      await expect(page).toHaveURL('http://localhost:5173/login')

      // Fill form values
      await page.locator('input[type="text"]').fill('mluukkai')
      await page.locator('input[type="password"]').fill('secretpassword')
      await page.getByRole('button', { name: 'login' }).click()

      // The app redirects back to the main route and updates navbar profile state
      await expect(page).toHaveURL('http://localhost:5173/')
      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await page.getByRole('link', { name: 'login' }).click()

      await page.locator('input[type="text"]').fill('mluukkai')
      await page.locator('input[type="password"]').fill('wrongpassword')
      await page.getByRole('button', { name: 'login' }).click()

      // Confirm error feedback visibility and ensure the dashboard link doesn't mount
      const errorNotification = page.locator('.error, div:has-text("wrong username or password")').first()
      await expect(errorNotification).toBeVisible()
      await expect(page.getByText('Matti Luukkainen logged in')).not.toBeVisible()
    })
  })

  test.describe('When logged in', () => {
    test.beforeEach(async ({ page }) => {
      // Programmatic step to sign in prior to workflow actions
      await page.getByRole('link', { name: 'login' }).click()
      await page.locator('input[type="text"]').fill('mluukkai')
      await page.locator('input[type="password"]').fill('secretpassword')
      await page.getByRole('button', { name: 'login' }).click()
      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
    })

    test('a logged-in user can create a blog', async ({ page }) => {
      // Click the newly added router navigation link element
      await page.getByRole('link', { name: 'new blog' }).click()
      await expect(page).toHaveURL('http://localhost:5173/create')

      // Fill in details
      await page.locator('input[type="text"]').nth(0).fill('Routing via Playwright E2E')
      await page.locator('input[type="text"]').nth(1).fill('Remix Competitor')
      await page.locator('input[type="text"]').nth(2).fill('https://reactrouter.com')
      await page.getByRole('button', { name: 'create' }).click()

      // The creation function hooks should redirect automatically back home
      await expect(page).toHaveURL('http://localhost:5173/')

      // Ensure the blog appears inside our updated home list feed
      const newBlogLink = page.getByRole('link', { name: 'Routing via Playwright E2E by Remix Competitor' })
      await expect(newBlogLink).toBeVisible()
    })

    test('a logged-in user can like blogs', async ({ page }) => {
      // Create a post layout entry first
      await page.getByRole('link', { name: 'new blog' }).click()
      await page.locator('input[type="text"]').nth(0).fill('Like testing on Single Views')
      await page.locator('input[type="text"]').nth(1).fill('Vite Enthusiast')
      await page.locator('input[type="text"]').nth(2).fill('https://vite.dev')
      await page.getByRole('button', { name: 'create' }).click()

      // Open the unique individual blog view route page by clicking its title list item link
      await page.getByRole('link', { name: 'Like testing on Single Views by Vite Enthusiast' }).click()

      // Confirm default starting metrics
      await expect(page.getByText('likes 0')).toBeVisible()

      // Fire a state change interaction mutation
      await page.getByRole('button', { name: 'like' }).click()
      await expect(page.getByText('likes 1')).toBeVisible()
    })

    test('a logged-in user can delete a blog', async ({ page }) => {
      // Seed entry for removal test
      await page.getByRole('link', { name: 'new blog' }).click()
      await page.locator('input[type="text"]').nth(0).fill('Transient Blog Entry')
      await page.locator('input[type="text"]').nth(1).fill('Discardable Author')
      await page.locator('input[type="text"]').nth(2).fill('https://example.com/wasted')
      await page.getByRole('button', { name: 'create' }).click()

      // Click the title to open up its dedicated subpage panel path
      await page.getByRole('link', { name: 'Transient Blog Entry by Discardable Author' }).click()

      // Handle the global confirmation modal event registration framework rules
      page.on('dialog', async dialog => {
        expect(dialog.message()).toContain('Remove blog Transient Blog Entry by Discardable Author')
        await dialog.accept()
      })

      // Select the delete trigger control
      await page.getByRole('button', { name: 'remove' }).click()

      // After successful unmounting, ensure it routes cleanly back to index and doesn't display the link
      await expect(page).toHaveURL('http://localhost:5173/')
      const missingLink = page.getByRole('link', { name: 'Transient Blog Entry by Discardable Author' })
      await expect(missingLink).not.toBeVisible()
    })
  })
})