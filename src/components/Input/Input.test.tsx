import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Input } from './Input';
import styles from './Input.module.css';

describe('Input', () => {
  // Invariant: a consumer's className is added after ours, never instead of it. Breaks if
  // className is forwarded to Base UI as is (the field would lose all its styles); no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Input aria-label="Tempo" className="extra" />);
    expect(screen.getByRole('textbox', { name: 'Tempo' }).className).toBe(`${styles.root} extra`);
  });
});
