import { existsSync } from 'node:fs';
import { defineConfig, devices } from '@playwright/test';

const browserChannel = process.env.PLAYWRIGHT_BROWSER_CHANNEL ?? (
  existsSync('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe') ||
  existsSync('C:/Program Files/Microsoft/Edge/Application/msedge.exe')
    ? 'msedge'
    : existsSync('C:/Program Files (x86)/Google/Chrome/Application/chrome.exe') ||
        existsSync('C:/Program Files/Google/Chrome/Application/chrome.exe')
      ? 'chrome'
      : undefined
);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry'
  },
  projects: [
    {
      name: browserChannel ?? 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        ...(browserChannel ? { channel: browserChannel } : {})
      }
    }
  ]
});
