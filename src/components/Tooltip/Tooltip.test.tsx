import { DirectionProvider } from '@base-ui/react/direction-provider';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tooltip } from './Tooltip';
import floating from '../_shared/floating.module.css';
import styles from './Tooltip.module.css';

function OpenTooltip({ className = '' }: { className?: string }) {
  return (
    <Tooltip.Root defaultOpen>
      <Tooltip.Trigger aria-label="Loop">L</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner data-testid="positioner" className={className}>
          <Tooltip.Popup data-testid="popup" className={className}>
            <Tooltip.Arrow data-testid="arrow" className={className} />
            Loop
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

describe('Tooltip', () => {
  // Invariant: the positioner tells the CSS which direction Base UI resolved logical sides with
  // (`data-direction`, from Base UI's context, not from the page), and carries a right-to-left
  // context over as `dir`; without a provider it sets no `dir`, so the page's own applies to the text.
  // Breaks if `data-direction` follows anything but Base UI's context (on an RTL page without a
  // provider, Base UI puts an `inline-start` popup on the left while the CSS would draw the gap and
  // the arrow for the right), if the `dir` line is dropped, or if `dir` is always set (an RTL page
  // without a provider would get left-to-right text). The RightToLeft story cannot catch these: its
  // provider and its `dir="rtl"` wrapper agree.
  it('follows Base UI\'s direction context, and leaves the page\'s dir alone without one', async () => {
    const { unmount } = render(
      <DirectionProvider direction="rtl">
        <OpenTooltip />
      </DirectionProvider>,
    );
    const rtl = await screen.findByTestId('positioner');
    expect(rtl.getAttribute('data-direction')).toBe('rtl');
    expect(rtl.getAttribute('dir')).toBe('rtl');
    unmount();

    // A right-to-left page without a provider: Base UI still resolves logical sides left to right.
    document.documentElement.dir = 'rtl';
    try {
      render(<OpenTooltip />);
      const plain = await screen.findByTestId('positioner');
      expect(plain.getAttribute('data-direction')).toBe('ltr');
      expect(plain.hasAttribute('dir')).toBe(false);
    } finally {
      document.documentElement.removeAttribute('dir');
    }
  });

  // Invariant: a consumer's className is added after each styled part's own class, never instead of
  // it. Breaks with `className ?? styles.popup` on any part; no story passes a className.
  it('keeps each part’s own class when given a className', async () => {
    render(<OpenTooltip className="extra" />);
    expect((await screen.findByTestId('positioner')).className).toBe(`${floating.positioner} ${styles.positioner} extra`);
    expect(screen.getByTestId('popup').className).toBe(`${floating.popup} ${styles.popup} extra`);
    expect(screen.getByTestId('arrow').className).toBe(`${floating.arrow} ${styles.arrow} extra`);
  });
});
