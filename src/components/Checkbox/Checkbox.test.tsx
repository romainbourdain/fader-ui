import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Checkbox } from './Checkbox';
import styles from './Checkbox.module.css';

describe('Checkbox', () => {
  // Invariant: a consumer's className is added after ours, never instead of it. Breaks if
  // className is forwarded to Base UI as is (the box would lose all its styles); no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Checkbox aria-label="Snap" className="extra" />);
    expect(screen.getByRole('checkbox', { name: 'Snap' }).className).toBe(`${styles.root} extra`);
  });
});
