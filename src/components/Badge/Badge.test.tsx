import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './Badge';
import styles from './Badge.module.css';

describe('Badge', () => {
  // Invariant: a consumer's className is added after ours, never instead of it. Breaks if
  // className is forwarded to the span as is (the badge would lose all its styles); no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Badge className="extra">Live</Badge>);
    expect(screen.getByText('Live').className).toBe(`${styles.root} extra`);
  });
});
