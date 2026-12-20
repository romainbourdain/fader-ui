import type { CSSProperties, ComponentProps } from 'react';
import styles from './Spinner.module.css';

const DOTS = 8;
const RING = 9; // radius of the ring, in the 24-unit viewBox
const DOT = 2; // radius of each dot

export interface SpinnerProps extends Omit<ComponentProps<'span'>, 'className' | 'children'> {
  /** What is loading, read by screen readers. */
  label?: string;
  /** Extra class names, appended after the component's own class. */
  className?: string;
}

/**
 * A ring of small dots that light up in turn while something loads. It is 1em square, so it
 * follows the font size of its parent (or of its own `className`). Under reduced motion the ring
 * stays still.
 *
 * It is a `status` region whose text is `label`, hidden visually. Screen readers do not reliably
 * read a live region that appears already filled, so also set `aria-busy` on the region that is
 * loading.
 */
export function Spinner({ label = 'Loading', className, ...props }: SpinnerProps) {
  return (
    <span {...props} role="status" className={className ? `${styles.root} ${className}` : styles.root}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.ring}>
        {Array.from({ length: DOTS }, (_, i) => {
          const angle = (i / DOTS) * 2 * Math.PI;
          return (
            <circle
              key={i}
              className={styles.dot}
              cx={12 + RING * Math.sin(angle)}
              cy={12 - RING * Math.cos(angle)}
              r={DOT}
              style={{ '--_step': i / DOTS } as CSSProperties}
            />
          );
        })}
      </svg>
      <span className={styles.label}>{label}</span>
    </span>
  );
}
