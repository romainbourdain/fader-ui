import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ContextMenu } from './ContextMenu';
import styles from './ContextMenu.module.css';

describe('ContextMenu', () => {
  // Invariant: a consumer's className is added after the area's own class, never instead of it, so
  // the area keeps its focus ring. Breaks with `className ?? styles.trigger`, or if Trigger stops
  // passing its class; no story passes a className, and none shows the ring on an area with one.
  it('keeps the trigger’s own class when given a className', () => {
    render(
      <ContextMenu.Root>
        <ContextMenu.Trigger data-testid="area" className="lane">
          Lane
        </ContextMenu.Trigger>
      </ContextMenu.Root>,
    );
    expect(screen.getByTestId('area').className).toBe(`${styles.trigger} lane`);
  });
});
