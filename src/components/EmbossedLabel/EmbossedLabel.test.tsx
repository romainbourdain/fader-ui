import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmbossedLabel } from './EmbossedLabel';
import styles from './EmbossedLabel.module.css';

describe('EmbossedLabel', () => {
  // Invariant: with `render`, the given element is the outer box and is named by the label's own text,
  // while the tape stays on an inline span inside it (embossed-label spec, *Lines* and *Accessibility*).
  // Breaking change: putting the tape class on the root (a heading's block box would draw one tape round
  // every line), or naming the root with an aria-label instead of its content.
  // Only this test: a single-line heading story looks the same either way, and axe accepts both.
  it('renders as the given element, named by its text, with the tape inside', () => {
    render(
      <EmbossedLabel render={<h2 />} tone="teal">
        Drum bus
      </EmbossedLabel>,
    );
    const heading = screen.getByRole('heading', { level: 2, name: 'Drum bus' });
    expect(heading.className).toBe(styles.root);
    expect(heading.getAttribute('aria-label')).toBeNull();
    const tape = heading.firstElementChild;
    expect(tape?.tagName).toBe('SPAN');
    expect(tape?.className).toBe(styles.tape);
    expect(tape?.textContent).toBe('Drum bus');
  });

  // Invariant: a consumer's className is added after ours, never instead of it.
  // Breaking change: `className ?? styles.root`, which drops ours. Only this test checks the merge.
  it('keeps its own class when given a className', () => {
    render(<EmbossedLabel className="extra" data-testid="label" />);
    expect(screen.getByTestId('label').className).toBe(`${styles.root} extra`);
  });
});
