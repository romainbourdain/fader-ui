import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Led } from './Led';
import styles from './Led.module.css';

describe('Led', () => {
  // Invariant: a light is decorative (hidden) unless it has a label, and then it is an image named
  // by that label. Breaks if the two modes are swapped or the label stops naming it (led spec,
  // *Accessibility*); axe passes a hidden light and an unnamed span alike, so no other test sees it.
  it('is hidden without a label and a named image with one', () => {
    const { container } = render(
      <>
        <Led lit data-testid="decorative" />
        <Led lit label="Recording: on" />
      </>,
    );
    expect(screen.getByTestId('decorative').getAttribute('aria-hidden')).toBe('true');
    expect(screen.getByRole('img', { name: 'Recording: on' })).toBeTruthy();
    expect(container.querySelectorAll('[role="img"]')).toHaveLength(1);
  });

  // Invariant: a consumer's className is added after ours, never instead of it.
  it('keeps its own class when given a className', () => {
    render(<Led className="extra" data-testid="led" />);
    expect(screen.getByTestId('led').className).toBe(`${styles.root} extra`);
  });
});
