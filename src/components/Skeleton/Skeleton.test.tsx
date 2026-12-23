import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from './Skeleton';
import styles from './Skeleton.module.css';

describe('Skeleton', () => {
  // Invariant: a skeleton is hidden from assistive technology, even when a consumer passes
  // aria-hidden={false}; the busy state belongs to the region around it. Breaks if aria-hidden is
  // dropped or placed before the spread props; axe passes an empty span either way.
  it('is hidden from assistive technology', () => {
    const { container } = render(
      <>
        <Skeleton />
        <Skeleton shape="circle" aria-hidden={false} />
      </>,
    );
    const shapes = [...container.children];
    expect(shapes.map((shape) => shape.getAttribute('aria-hidden'))).toEqual(['true', 'true']);
  });

  // Invariant: a consumer's className is added after ours, never instead of it (sizing a shape
  // relies on it).
  it('keeps its own class when given a className', () => {
    const { container } = render(<Skeleton className="extra" />);
    expect(container.firstElementChild?.className).toBe(`${styles.root} extra`);
  });
});
