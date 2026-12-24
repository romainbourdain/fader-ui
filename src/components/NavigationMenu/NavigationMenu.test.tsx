import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NavigationMenu } from './NavigationMenu';
import styles from './NavigationMenu.module.css';

describe('NavigationMenu', () => {
  // Invariant: a consumer's className is added after each bar part's own class, never instead of it.
  // Breaks with `className ?? styles.x` on any of these parts; no story passes a className.
  it('keeps the bar parts’ own classes when given a className', () => {
    render(
      <NavigationMenu.Root data-testid="root" className="extra">
        <NavigationMenu.List data-testid="list" className="extra">
          <NavigationMenu.Item data-testid="item" className="extra">
            <NavigationMenu.Trigger className="extra">Instruments</NavigationMenu.Trigger>
          </NavigationMenu.Item>
          <NavigationMenu.Item>
            <NavigationMenu.Link href="#changelog" className="extra">
              Changelog
            </NavigationMenu.Link>
          </NavigationMenu.Item>
        </NavigationMenu.List>
      </NavigationMenu.Root>,
    );
    expect(screen.getByTestId('root').className).toBe(`${styles.root} extra`);
    expect(screen.getByTestId('list').className).toBe(`${styles.list} extra`);
    expect(screen.getByTestId('item').className).toBe(`${styles.item} extra`);
    expect(screen.getByRole('button', { name: 'Instruments' }).className).toBe(`${styles.trigger} extra`);
    expect(screen.getByRole('link', { name: 'Changelog' }).className).toBe(`${styles.barLink} extra`);
  });
});
