import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: '.',
  testMatch: '*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  // Tight thresholds: the container renders deterministically, and skeuomorphic shading changes are subtle
  // (Playwright's default per-pixel threshold of 0.2 let a broken, half-transparent key pass).
  expect: { toHaveScreenshot: { threshold: 0.02, maxDiffPixelRatio: 0.001, animations: 'disabled', caret: 'hide' } },
  use: { baseURL: 'http://localhost:6007', ...devices['Desktop Chrome'], viewport: { width: 1024, height: 640 } },
  webServer: { command: 'node serve.mjs', url: 'http://localhost:6007/index.json', reuseExistingServer: !process.env.CI },
});
