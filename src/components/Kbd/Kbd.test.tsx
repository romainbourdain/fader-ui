import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Kbd } from './Kbd';
import styles from './Kbd.module.css';

describe('Kbd', () => {
  // Invariant: a consumer's className is added after ours, never instead of it. Breaks if the
  // consumer's className replaces ours (the key would lose all its styles); no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Kbd className="extra">K</Kbd>);
    expect(screen.getByText('K').className).toBe(`${styles.root} extra`);
  });
});
