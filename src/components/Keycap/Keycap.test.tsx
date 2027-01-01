import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { KeyBed, Keycap } from './Keycap';
import styles from './Keycap.module.css';

describe('Keycap', () => {
  // Invariant: a keycap latches. Breaks if it is rebuilt on a momentary button.
  it('latches on and off and reports each change', async () => {
    const onPressedChange = vi.fn();
    render(<Keycap onPressedChange={onPressedChange}>Synth</Keycap>);
    const key = screen.getByRole('button', { name: 'Synth' });

    await userEvent.click(key);
    expect(key).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(key);
    expect(key).toHaveAttribute('aria-pressed', 'false');
    expect(onPressedChange.mock.calls.map(([pressed]) => pressed)).toEqual([true, false]);
  });

  // Invariant: the accessible name is the label only. Breaks if the icon, the LED or the dish become readable.
  it('takes its accessible name from the label, not the icon', () => {
    render(<Keycap icon={<svg role="img" aria-label="star" />}>Voice</Keycap>);
    expect(screen.getByRole('button')).toHaveAccessibleName('Voice');
  });
});

describe('KeyBed', () => {
  // Invariant: the bed is presentational: it adds no role and no name by itself (a name on a plain div is
  // prohibited in ARIA 1.2), and the role, the name and the class the consumer gives reach the element it
  // renders, a `render` element included, after the bed's own class (keycap spec, *Key bed*).
  // Breaking change: a default `role="group"`, which would leave every unnamed bed an unnamed group; props
  // or the class dropped when `render` is used.
  // Only this test: axe does not flag an unnamed group, and every bed in the stories is given a role.
  it('has no role or name of its own and passes the consumer’s to the element it renders', () => {
    render(
      <>
        <KeyBed data-testid="plain">
          <Keycap>Play</Keycap>
        </KeyBed>
        <KeyBed render={<fieldset />} role="group" aria-label="Transport" className="extra">
          <Keycap>Stop</Keycap>
        </KeyBed>
      </>,
    );
    const plain = screen.getByTestId('plain');
    expect(plain.tagName).toBe('DIV');
    expect(plain.hasAttribute('role')).toBe(false);
    expect(plain.hasAttribute('aria-label')).toBe(false);

    const group = screen.getByRole('group', { name: 'Transport' });
    expect(group.tagName).toBe('FIELDSET');
    expect(group.className).toBe(`${styles.bed} extra`);
    // Each key stays an independent toggle button inside it.
    expect(screen.getByRole('button', { name: 'Stop' })).toHaveAttribute('aria-pressed', 'false');
  });

  // Invariant: `columns` lays the keys on a grid only for a whole number of at least one; anything else
  // leaves them in one wrapping row, and the consumer's own inline style is kept beside the column count.
  // Breaking change: passing the number straight to CSS (`repeat(0, …)` and `repeat(2.5, …)` are invalid,
  // and the grid would fall back to one narrow column), or replacing the consumer's `style`.
  // Only this test: the stories only use valid counts and pass no style.
  it('makes a grid for a whole number of columns and a wrapping row otherwise', () => {
    render(
      <>
        <KeyBed data-testid="grid" columns={3} style={{ margin: '1px' }} />
        <KeyBed data-testid="none" />
        <KeyBed data-testid="zero" columns={0} />
        <KeyBed data-testid="fraction" columns={2.5} />
      </>,
    );
    const grid = screen.getByTestId('grid');
    expect(grid).toHaveAttribute('data-columns', '3');
    expect(grid.style.getPropertyValue('--_columns')).toBe('3');
    expect(grid.style.margin).toBe('1px');
    for (const id of ['none', 'zero', 'fraction']) {
      expect(screen.getByTestId(id).hasAttribute('data-columns')).toBe(false);
      expect(screen.getByTestId(id).style.getPropertyValue('--_columns')).toBe('');
    }
  });
});
