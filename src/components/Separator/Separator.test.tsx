import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Separator } from './Separator';
import styles from './Separator.module.css';

describe('Separator', () => {
  // Invariant: a consumer's className is added after ours, never instead of it. Breaks if
  // className is forwarded to Base UI as is (the line would lose all its styles); no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Separator className="extra" />);
    expect(screen.getByRole('separator').className).toBe(`${styles.root} extra`);
  });
});
