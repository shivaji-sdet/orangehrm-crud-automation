import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  retries: 1,
  workers: 1,
  reporter: [['html'], ['list']],

  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    actionTimeout: 30000,
  },

  projects: [
    {
      name: 'chrome',
      use: { browserName: 'chromium' },
    },
  ],
});
