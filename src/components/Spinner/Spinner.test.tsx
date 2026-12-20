import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Spinner } from './Spinner';
import styles from './Spinner.module.css';

describe('Spinner', () => {
  // Invariant: the spinner is a status region whose text is its label (live regions read their
  // content, not their name), by default and with a custom label. Breaks if the role is dropped or
  // the label moves into aria-label or into the hidden svg; the visual tests only see pixels.
  it('is a status whose text is its label', () => {
    render(
      <>
        <Spinner />
        <Spinner label="Rendering mixdown" />
      </>,
    );
    expect(screen.getAllByRole('status').map((status) => status.textContent)).toEqual(['Loading', 'Rendering mixdown']);
  });

  // Invariant: each dot carries its own step, its place around the ring from 0 to 7/8, which staggers the animation
  // so the dots light in turn. Breaks if the step is dropped or repeated (all dots would pulse
  // together); the visual tests run with reduced motion, where the ring is still, so they cannot see it.
  it('gives each dot its own step around the ring', () => {
    const { container } = render(<Spinner />);
    const steps = [...container.querySelectorAll('circle')].map((dot) => (dot as SVGElement).style.getPropertyValue('--_step'));
    expect(steps).toEqual(['0', '0.125', '0.25', '0.375', '0.5', '0.625', '0.75', '0.875']);
  });

  // Invariant: a consumer's className is added after ours, never instead of it.
  it('keeps its own class when given a className', () => {
    render(<Spinner className="extra" />);
    expect(screen.getByRole('status').className).toBe(`${styles.root} extra`);
  });
});
