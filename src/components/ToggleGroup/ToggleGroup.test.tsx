import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Toggle } from '../Toggle';
import { ToggleGroup } from './ToggleGroup';
import styles from './ToggleGroup.module.css';

describe('ToggleGroup', () => {
  // Invariant: a consumer's className is added after ours, never instead of it. Breaks if
  // className is forwarded to Base UI as is (the bed would lose all its styles); no story passes one.
  it('keeps its own class when given a className', () => {
    render(
      <ToggleGroup aria-label="Grid" className="extra">
        <Toggle value="1/4">1/4</Toggle>
      </ToggleGroup>,
    );
    expect(screen.getByRole('group', { name: 'Grid' }).className).toBe(`${styles.root} extra`);
  });
});
