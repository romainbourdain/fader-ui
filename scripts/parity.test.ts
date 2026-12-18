import { describe, expect, it } from 'vitest';
import type { CatalogItem } from '../parity/catalog.ts';
import { gapsErrors, itemState } from './parity.ts';

const item = (id: string, component: string): CatalogItem => ({
  id, component, source: 'fader', group: 'hardware', base: 'custom', priority: 1, size: 'S',
});

const gaps = (...ids: string[]) =>
  `# Gaps\n\n## Components\n\n| # | Id |\n|---|---|\n${ids.map((id, i) => `| ${i + 1} | \`${id}\` |`).join('\n')}\n\n## Notes\n`;

describe('parity', () => {
  // Invariant: an item is done only once it is exported. Breaks if the export check is dropped.
  it('keeps an unexported component out of done', () => {
    const files = new Set(['src/components/Led/Led.tsx', 'src/components/Led/index.ts', 'src/components/Led/Led.stories.tsx', 'src/components/Led']);
    const state = itemState(item('led', 'Led'), (p) => files.has(p), '');
    expect(state.status).toBe('partial');
    expect(itemState(item('led', 'Led'), (p) => files.has(p), "export * from './components/Led';").status).toBe('done');
  });

  // Invariant: gaps.md lists exactly the open items. Breaks if either direction stops being checked.
  it('reports open items without a row and rows for done items', () => {
    const open = itemState(item('knob', 'Knob'), () => false, '');
    const done = { ...itemState(item('led', 'Led'), () => true, "'./components/Led'") };
    expect(gapsErrors([open, done], gaps('knob'))).toEqual([]);
    expect(gapsErrors([open, done], gaps())).toHaveLength(1);
    expect(gapsErrors([open, done], gaps('knob', 'led'))).toHaveLength(1);
  });
});
