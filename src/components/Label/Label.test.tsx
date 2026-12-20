import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Label } from './Label';
import styles from './Label.module.css';

describe('Label', () => {
  // Invariant: a consumer's className is added after ours, never instead of it. Breaks if
  // className is forwarded to Base UI as is (the label would lose all its styles); no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Label className="extra">Tempo</Label>);
    expect(screen.getByText('Tempo').className).toBe(`${styles.root} extra`);
  });
});
