import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Collapsible } from './Collapsible';
import styles from './Collapsible.module.css';

describe('Collapsible', () => {
  // Invariant: a consumer's className is added after each part's own class, never instead of it.
  // Breaks with `className ?? styles.trigger` (or forwarding className as is) on any part; no story passes a className.
  it('keeps each part’s own class when given a className', () => {
    render(
      <Collapsible.Root data-testid="root" className="extra" defaultOpen>
        <Collapsible.Trigger className="extra">Three more inserts</Collapsible.Trigger>
        <Collapsible.Panel data-testid="panel" className="extra">Plate reverb</Collapsible.Panel>
      </Collapsible.Root>,
    );
    expect(screen.getByTestId('root').className).toBe(`${styles.root} extra`);
    expect(screen.getByRole('button', { name: 'Three more inserts' }).className).toBe(`${styles.trigger} extra`);
    expect(screen.getByTestId('panel').className).toBe(`${styles.panel} extra`);
  });
});
