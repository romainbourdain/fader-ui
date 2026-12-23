import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Avatar } from './Avatar';
import styles from './Avatar.module.css';

describe('Avatar', () => {
  // Invariant: a consumer's className is added after each part's own class, never instead of it.
  // Breaks with `className ?? styles.root` (or forwarding className as is) on any part; no story passes a className.
  it('keeps each part’s own class when given a className', () => {
    render(
      <Avatar.Root data-testid="root" className="extra">
        <Avatar.Image keepMounted src="portrait.png" alt="Ada Lindqvist" className="extra" />
        <Avatar.Fallback className="extra">AL</Avatar.Fallback>
      </Avatar.Root>,
    );
    expect(screen.getByTestId('root').className).toBe(`${styles.root} extra`);
    // keepMounted renders the image before it loads (jsdom never loads it), hidden until then.
    expect(screen.getByRole('img', { hidden: true }).className).toBe(`${styles.image} extra`);
    expect(screen.getByText('AL').className).toBe(`${styles.fallback} extra`);
  });
});
