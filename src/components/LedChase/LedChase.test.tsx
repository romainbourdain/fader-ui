import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LedChase } from './LedChase';
import styles from './LedChase.module.css';

afterEach(() => {
  vi.useRealTimers();
});

describe('LedChase', () => {
  // Invariant: the running light starts at the first light (the inline start) and moves on by one light
  // a step, in DOM order, so a right-to-left layout runs it from right to left. Breaks if the light runs
  // backwards, skips lights, or several lights run at once.
  it('runs one light at a time from the first light to the last', () => {
    vi.useFakeTimers();
    render(<LedChase lit count={4} continuous data-testid="chase" />);
    const lit = () => Array.from(screen.getByTestId('chase').children, (light) => light.hasAttribute('data-lit'));
    const running: number[] = [];
    for (let step = 0; step < 6; step++) {
      expect(lit().filter(Boolean)).toHaveLength(1);
      running.push(lit().indexOf(true));
      act(() => {
        vi.advanceTimersByTime(200);
      });
    }
    expect(running).toEqual([0, 1, 2, 3, 0, 1]);
  });

  // Invariant: with a label the row is one image named by it, its lights hidden; without one, the whole
  // row is hidden. Breaks if each light is exposed on its own or the label stops naming the row; axe
  // passes a hidden row and an unnamed span alike.
  it('is one named image with a label, and hidden without one', () => {
    const { container } = render(
      <>
        <LedChase lit label="Searching for devices" />
        <LedChase lit data-testid="decorative" />
      </>,
    );
    const row = screen.getByRole('img', { name: 'Searching for devices' });
    expect(container.querySelectorAll('[role="img"]')).toHaveLength(1);
    for (const light of row.children) expect(light).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('decorative')).toHaveAttribute('aria-hidden', 'true');
  });

  // Invariant: a consumer's className is added after ours, never instead of it.
  it('keeps its own class when given a className', () => {
    render(<LedChase className="extra" data-testid="chase" />);
    expect(screen.getByTestId('chase').className).toBe(`${styles.root} extra`);
  });
});
