import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Keycap } from './Keycap';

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

  // Invariant: the accessible name is the label only. Breaks if the icon or LED become readable.
  it('takes its accessible name from the label, not the icon', () => {
    render(<Keycap icon={<svg role="img" aria-label="star" />}>Voice</Keycap>);
    expect(screen.getByRole('button')).toHaveAccessibleName('Voice');
  });
});
