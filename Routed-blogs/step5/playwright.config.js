/** @type {import('@playwright/test').PlaywrightTestConfig} */
module.exports = {
  use: {
    baseURL: 'http://localhost:5181'
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } }
  ]
}
