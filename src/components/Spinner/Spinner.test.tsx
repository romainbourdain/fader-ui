import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Spinner } from './Spinner';
import styles from './Spinner.module.css';

describe('Spinner', () => {
  // Invariant: the spinner is announced as a status with a name, by default and with a custom label.
  // Breaks if the role or the aria-label is dropped or moved onto the hidden svg; the visual tests
  // only see pixels, and axe does not require a name on a status.
  it('is a status named by its label', () => {
    render(
      <>
        <Spinner />
        <Spinner label="Rendering mixdown" />
      </>,
    );
    expect(screen.getByRole('status', { name: 'Loading' })).toBeTruthy();
    expect(screen.getByRole('status', { name: 'Rendering mixdown' })).toBeTruthy();
  });

  // Invariant: each dot carries its own step, 0 to 7 around the ring, which staggers the animation
  // so the dots light in turn. Breaks if the step is dropped or repeated (all dots would pulse
  // together); the visual tests run with reduced motion, where the ring is still, so they cannot see it.
  it('gives each dot its own step around the ring', () => {
    const { container } = render(<Spinner />);
    const steps = [...container.querySelectorAll('circle')].map((dot) => (dot as SVGElement).style.getPropertyValue('--_step'));
    expect(steps).toEqual(['0', '1', '2', '3', '4', '5', '6', '7']);
  });

  // Invariant: a consumer's className is added after ours, never instead of it.
  it('keeps its own class when given a className', () => {
    render(<Spinner className="extra" />);
    expect(screen.getByRole('status').className).toBe(`${styles.root} extra`);
  });
});
