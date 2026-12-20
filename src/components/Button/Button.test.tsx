import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button } from './Button';
import styles from './Button.module.css';

describe('Button', () => {
  // Invariant: a consumer's className is added after ours, never instead of it. Breaks if
  // className is forwarded to Base UI as is (the button would lose all its styles); no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Button className="extra">Save</Button>);
    expect(screen.getByRole('button', { name: 'Save' }).className).toBe(`${styles.root} extra`);
  });
});
