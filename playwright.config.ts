import { defineConfig } from '@playwright/test';
import { browserName, deviceType, workers, fullyParallel } from './e2e/config/validateEnv';
import dotenv from 'dotenv';
import { devices } from '@playwright/test';
dotenv.config();
export default defineConfig({
  use: {
    headless: process.env.HEADLESS === 'true', // Use the HEADLESS environment variable
    screenshot: 'only-on-failure', // Take screenshots only on test failure
  }, 
  projects:[
  {
    name: 'chromium',
    use: deviceType === 'desktop' ? { ...devices['Desktop Chrome'] } : { ...devices['Pixel 5'] },
  }],

  reporter: [
    ['list'], // Default reporter
    ['html', { outputFolder: 'playwright-report' }] // HTML reporter
  ],
  workers: workers, // Set the number of workers based on the WORKERS environment variable
  fullyParallel: fullyParallel, // Set fullyParallel based on the FULLY_PARALLEL environment variable
});
