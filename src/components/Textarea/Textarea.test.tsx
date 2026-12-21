import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Textarea } from './Textarea';
import styles from './Textarea.module.css';

describe('Textarea', () => {
  // Invariant: a consumer's className is added after ours, never instead of it. Breaks if
  // className is forwarded to Base UI as is (the field would lose all its styles); no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Textarea aria-label="Notes" className="extra" />);
    expect(screen.getByRole('textbox', { name: 'Notes' }).className).toBe(`${styles.root} extra`);
  });
});
