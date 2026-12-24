import { DirectionProvider } from '@base-ui/react/direction-provider';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HoverCard } from './HoverCard';
import floating from '../_shared/floating.module.css';
import styles from './HoverCard.module.css';

function OpenHoverCard({ className = '' }: { className?: string }) {
  return (
    <HoverCard.Root defaultOpen>
      <HoverCard.Trigger data-testid="trigger" href="#ada" className={className}>
        Ada
      </HoverCard.Trigger>
      <HoverCard.Portal>
        <HoverCard.Positioner data-testid="positioner" className={className}>
          <HoverCard.Popup data-testid="popup" className={className}>
            <HoverCard.Arrow data-testid="arrow" className={className} />
            <p>Mix engineer.</p>
          </HoverCard.Popup>
        </HoverCard.Positioner>
      </HoverCard.Portal>
    </HoverCard.Root>
  );
}

describe('HoverCard', () => {
  // Invariant: the positioner tells the CSS which direction Base UI resolved logical sides with
  // (`data-direction`, from Base UI's context, not from the page), and carries a right-to-left
  // context over as `dir`; without a provider it sets no `dir`, so the page's own applies.
  // Breaks if `data-direction` follows anything but Base UI's context (on an RTL page without a
  // provider, Base UI puts an `inline-start` card on the left while the CSS would draw the gap and
  // the arrow for the right), if the `dir` line is dropped, or if `dir` is always set. The
  // RightToLeft story cannot catch these: its provider and its `dir="rtl"` wrapper agree.
  it('follows Base UI\'s direction context, and leaves the page\'s dir alone without one', async () => {
    const { unmount } = render(
      <DirectionProvider direction="rtl">
        <OpenHoverCard />
      </DirectionProvider>,
    );
    const rtl = await screen.findByTestId('positioner');
    expect(rtl.getAttribute('data-direction')).toBe('rtl');
    expect(rtl.getAttribute('dir')).toBe('rtl');
    unmount();

    // A right-to-left page without a provider: Base UI still resolves logical sides left to right.
    document.documentElement.dir = 'rtl';
    try {
      render(<OpenHoverCard />);
      const plain = await screen.findByTestId('positioner');
      expect(plain.getAttribute('data-direction')).toBe('ltr');
      expect(plain.hasAttribute('dir')).toBe(false);
    } finally {
      document.documentElement.removeAttribute('dir');
    }
  });

  // Invariant: a consumer's className is added after each styled part's own class, never instead of
  // it, and the popup's children sit in its content box, which the consumer's class does not reach.
  // Breaks with `className ?? styles.trigger` on any part, or if the className is passed to the
  // content box; no story passes a className.
  it('keeps each part’s own class when given a className', async () => {
    render(<OpenHoverCard className="extra" />);
    expect((await screen.findByTestId('positioner')).className).toBe(`${floating.positioner} ${styles.positioner} extra`);
    for (const part of ['popup', 'arrow'] as const) {
      expect(screen.getByTestId(part).className).toBe(`${floating[part]} ${styles[part]} extra`);
    }
    expect(screen.getByTestId('trigger').className).toBe(`${styles.trigger} extra`);
    expect(screen.getByText('Mix engineer.').parentElement?.className).toBe(styles.content);
  });
});
