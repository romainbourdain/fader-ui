import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Toggle } from './Toggle';
import styles from './Toggle.module.css';

describe('Toggle', () => {
  // Invariant: a consumer's className is added after ours, never instead of it. Breaks if
  // className is forwarded to Base UI as is (the toggle would lose all its styles); no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Toggle className="extra">Solo</Toggle>);
    expect(screen.getByRole('button', { name: 'Solo' }).className).toBe(`${styles.root} extra`);
  });
});
