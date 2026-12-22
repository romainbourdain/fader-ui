import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Accordion } from './Accordion';
import styles from './Accordion.module.css';

describe('Accordion', () => {
  // Invariant: a consumer's className is added after each part's own class, never instead of it.
  // Breaks with `className ?? styles.trigger` (or forwarding className as is) on any part; no story passes a className.
  it('keeps each part’s own class when given a className', () => {
    render(
      <Accordion.Root data-testid="root" className="extra" defaultValue={['a']}>
        <Accordion.Item data-testid="item" className="extra" value="a">
          <Accordion.Header data-testid="header" className="extra">
            <Accordion.Trigger className="extra">Input routing</Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel data-testid="panel" className="extra">Mono</Accordion.Panel>
        </Accordion.Item>
      </Accordion.Root>,
    );
    expect(screen.getByTestId('root').className).toBe(`${styles.root} extra`);
    expect(screen.getByTestId('item').className).toBe(`${styles.item} extra`);
    expect(screen.getByTestId('header').className).toBe(`${styles.header} extra`);
    expect(screen.getByRole('button', { name: 'Input routing' }).className).toBe(`${styles.trigger} extra`);
    expect(screen.getByTestId('panel').className).toBe(`${styles.panel} extra`);
  });
});
