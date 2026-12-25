import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Rack } from './Rack';
import styles from './Rack.module.css';

describe('Rack', () => {
  // Invariant: the ears and their screws are decoration hidden from assistive technology, and
  // `ears={false}` removes them while `data-ears` follows the prop (rack spec, *Accessibility* and
  // *Narrow widths*). Breaks if `aria-hidden` is dropped from an ear (axe does not flag an empty
  // decorative span) or the attribute stops mirroring the prop; the screenshots show neither.
  it('hides the ears from assistive technology and leaves them out without `ears`', () => {
    const { getByTestId } = render(
      <>
        <Rack.Root data-testid="eared">
          <div>Module</div>
        </Rack.Root>
        <Rack.Root data-testid="plain" ears={false}>
          <div>Module</div>
        </Rack.Root>
      </>,
    );
    const eared = getByTestId('eared');
    const ears = eared.querySelectorAll(`.${styles.ear}`);
    expect(eared.hasAttribute('data-ears')).toBe(true);
    expect(ears).toHaveLength(2);
    for (const ear of ears) {
      expect(ear.getAttribute('aria-hidden')).toBe('true');
      expect(ear.querySelectorAll(`.${styles.screw}`)).toHaveLength(2);
    }

    const plain = getByTestId('plain');
    expect(plain.hasAttribute('data-ears')).toBe(false);
    expect(plain.querySelectorAll(`.${styles.ear}, .${styles.screw}`)).toHaveLength(0);
  });
});
