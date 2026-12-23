import { DirectionProvider } from '@base-ui/react/direction-provider';
import { act, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Popover } from './Popover';
import floating from '../_shared/floating.module.css';
import styles from './Popover.module.css';

function OpenPopover({ className = '' }: { className?: string }) {
  return (
    <Popover.Root defaultOpen>
      <Popover.Trigger>Open</Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner data-testid="positioner" className={className}>
          <Popover.Popup data-testid="popup" className={className}>
            <Popover.Arrow data-testid="arrow" className={className} />
            <Popover.Title data-testid="title" className={className}>Latency</Popover.Title>
            <Popover.Description data-testid="description" className={className}>Lower the buffer.</Popover.Description>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}

describe('Popover', () => {
  // Invariant: the positioner tells the CSS which direction Base UI resolved logical sides with
  // (`data-direction`, from Base UI's context, not from the page), and carries a right-to-left
  // context over as `dir`; without a provider it sets no `dir`, so the page's own applies.
  // Breaks if `data-direction` follows anything but Base UI's context (on an RTL page without a
  // provider, Base UI puts an `inline-start` popup on the left while the CSS would draw the gap and
  // the arrow for the right), if the `dir` line is dropped, or if `dir` is always set. The
  // RightToLeft story cannot catch these: its provider and its `dir="rtl"` wrapper agree.
  it('follows Base UI\'s direction context, and leaves the page\'s dir alone without one', async () => {
    const { unmount } = render(
      <DirectionProvider direction="rtl">
        <OpenPopover />
      </DirectionProvider>,
    );
    const rtl = await screen.findByTestId('positioner');
    expect(rtl.getAttribute('data-direction')).toBe('rtl');
    expect(rtl.getAttribute('dir')).toBe('rtl');
    unmount();

    // A right-to-left page without a provider: Base UI still resolves logical sides left to right.
    document.documentElement.dir = 'rtl';
    try {
      render(<OpenPopover />);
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
    render(<OpenPopover className="extra" />);
    expect((await screen.findByTestId('positioner')).className).toBe(`${floating.positioner} ${styles.positioner} extra`);
    for (const part of ['popup', 'arrow'] as const) {
      expect(screen.getByTestId(part).className).toBe(`${floating[part]} ${styles[part]} extra`);
    }
    for (const part of ['title', 'description'] as const) {
      expect(screen.getByTestId(part).className).toBe(`${styles[part]} extra`);
    }
  });

  // Invariant: when focus lands on the popup itself (Base UI does that when nothing inside can take
  // focus), it moves on to the box inside that scrolls, so the keyboard can scroll long content.
  // Breaks if the onFocus hand-off is dropped or the box loses its tabIndex; no story moves focus.
  it('hands focus on the popup to its scrolling content box', async () => {
    render(<OpenPopover />);
    const popup = await screen.findByTestId('popup');
    act(() => popup.focus());
    expect(document.activeElement).not.toBe(popup);
    expect(document.activeElement?.parentElement).toBe(popup);
    expect(document.activeElement?.className).toBe(styles.content);
  });
});
