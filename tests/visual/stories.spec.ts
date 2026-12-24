import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import axe from 'axe-core';
import { readFileSync } from 'node:fs';
import { focusGuardAxeRule } from '../../.storybook/axe-focus-guards.ts';

interface Entry { id: string; type: 'story' | 'docs'; tags?: string[] }
const index = JSON.parse(readFileSync(new URL('../../storybook-static/index.json', import.meta.url), 'utf8')) as { entries: Record<string, Entry> };
// `skip-visual` only skips the screenshot; every story is still checked with axe.
const stories = Object.values(index.entries).filter((e) => e.type === 'story');
const themes = ['light', 'dark'] as const;
const wcagTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
// `aria-hidden-focus` skips Base UI's focus guards: a false positive, excluded with the operator's
// agreement on 2026-12-24; remove when Base UI or axe fixes it (.storybook/axe-focus-guards.ts).
// AxeBuilder has no `configure()`, so the rule change rides on the axe source it injects.
const axeSource = `${axe.source};axe.configure(${JSON.stringify({ rules: [focusGuardAxeRule] })});`;

// Storybook's a11y addon runs its own axe in the same page after each render; axe refuses a
// second concurrent run, so wait for the addon's run to finish and try again.
async function axeViolations(page: Page): Promise<string[]> {
  for (let attempt = 1; ; attempt++) {
    try {
      const { violations } = await new AxeBuilder({ page, axeSource }).include('#storybook-root').withTags(wcagTags).analyze();
      return violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length})`);
    } catch (error) {
      if (attempt >= 20 || !String(error).includes('Axe is already running')) throw error;
      await page.waitForTimeout(250);
    }
  }
}

for (const story of stories) {
  for (const theme of themes) {
    test(`${story.id} [${theme}]`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce', colorScheme: theme });
      await page.goto(`/iframe.html?id=${story.id}&viewMode=story&globals=theme:${theme}`);
      const root = page.locator('#storybook-root');
      await expect(root.locator(':scope > *').first()).toBeVisible();
      await page.evaluate(() => document.fonts.ready);

      if (!story.tags?.includes('skip-visual')) await expect(root).toHaveScreenshot(`${story.id}--${theme}.png`);

      expect(await axeViolations(page)).toEqual([]);
    });
  }
}
