import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Menubar } from './Menubar';
import styles from './Menubar.module.css';

describe('Menubar', () => {
  // Invariant: a consumer's className is added after the bar's and the trigger's own classes, never
  // instead of them. Breaks with `className ?? styles.x` on either part; no story passes a className
  // (the menu parts are DropdownMenu's, whose own test covers them).
  it('keeps the bar’s and the trigger’s own class when given a className', () => {
    render(
      <Menubar.Root data-testid="bar" className="extra">
        <Menubar.Menu>
          <Menubar.Trigger className="extra">File</Menubar.Trigger>
        </Menubar.Menu>
      </Menubar.Root>,
    );
    expect(screen.getByTestId('bar').className).toBe(`${styles.root} extra`);
    expect(screen.getByRole('menuitem', { name: 'File' }).className).toBe(`${styles.trigger} extra`);
  });
});
