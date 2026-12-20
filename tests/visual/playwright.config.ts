import { defineConfig, devices } from '@playwright/test';
import { fileURLToPath } from 'node:url';

// Resolve `system-ui` to a font with real weights (see fonts.conf); inherited by workers and browsers.
process.env.FONTCONFIG_FILE = fileURLToPath(new URL('./fonts.conf', import.meta.url));

export default defineConfig({
  testDir: '.',
  testMatch: '*.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  snapshotPathTemplate: '{testDir}/__screenshots__/{arg}{ext}',
  // Tight thresholds: the container renders deterministically, and skeuomorphic shading changes are subtle
  // (Playwright's default per-pixel threshold of 0.2 let a broken, half-transparent key pass). No pixel
  // budget either: a ratio is relative to the whole story canvas, and 0.1% of it hid a ~60-pixel LED rim.
  expect: { toHaveScreenshot: { threshold: 0.02, maxDiffPixels: 0, animations: 'disabled', caret: 'hide' } },
  use: { baseURL: 'http://localhost:6007', ...devices['Desktop Chrome'], viewport: { width: 1024, height: 640 } },
  webServer: { command: 'node serve.mjs', url: 'http://localhost:6007/index.json', reuseExistingServer: !process.env.CI },
});
