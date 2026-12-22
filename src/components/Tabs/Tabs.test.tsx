import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tabs } from './Tabs';
import styles from './Tabs.module.css';

describe('Tabs', () => {
  // Invariant: a consumer's className is added after each part's own class, never instead of it.
  // Breaks with `className ?? styles.list` (or a dropped merge) on any part; no story passes a className.
  it('keeps each part’s own class when given a className', () => {
    render(
      <Tabs.Root data-testid="root" defaultValue="a" className="extra">
        <Tabs.List aria-label="Session" className="extra">
          <Tabs.Tab value="a" className="extra">
            A
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a" className="extra">
          Panel
        </Tabs.Panel>
      </Tabs.Root>,
    );
    expect(screen.getByTestId('root').className).toBe(`${styles.root} extra`);
    expect(screen.getByRole('tablist').className).toBe(`${styles.list} extra`);
    expect(screen.getByRole('tab').className).toBe(`${styles.tab} extra`);
    expect(screen.getByRole('tabpanel').className).toBe(`${styles.panel} extra`);
  });
});
