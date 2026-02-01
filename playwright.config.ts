import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './playwright-k6-performance/tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: process.env.WORKERS ? parseInt(process.env.WORKERS) : 10, // 10 parallel workers for load testing
  reporter: 'html',
  use: {
    trace: 'off', // Disable trace for performance
    video: 'off', // Disable video for performance
    screenshot: 'off', // Disable screenshots for performance
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
