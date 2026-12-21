import { DirectionProvider } from '@base-ui/react/direction-provider';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tooltip } from './Tooltip';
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
  // Invariant: the portaled positioner carries a right-to-left direction context over as `dir`, so
  // the gap, the arrow and the text follow the side Base UI picked; without a provider it sets no
  // `dir`, so the page's own applies. Breaks if the `dir` line is dropped (an RTL app gets a
  // left-to-right popup in <body>) or always set (an RTL page without a provider is forced LTR).
  // The RightToLeft story cannot catch it: its portal stays inside a `dir="rtl"` element.
  it('carries a right-to-left direction into the portal, and nothing else', async () => {
    const { unmount } = render(
      <DirectionProvider direction="rtl">
        <OpenTooltip />
      </DirectionProvider>,
    );
    expect((await screen.findByTestId('positioner')).getAttribute('dir')).toBe('rtl');
    unmount();

    render(<OpenTooltip />);
    expect((await screen.findByTestId('positioner')).hasAttribute('dir')).toBe(false);
  });

  // Invariant: a consumer's className is added after each styled part's own class, never instead of
  // it. Breaks with `className ?? styles.popup` on any part; no story passes a className.
  it('keeps each part’s own class when given a className', async () => {
    render(<OpenTooltip className="extra" />);
    expect((await screen.findByTestId('positioner')).className).toBe(`${styles.positioner} extra`);
    expect(screen.getByTestId('popup').className).toBe(`${styles.popup} extra`);
    expect(screen.getByTestId('arrow').className).toBe(`${styles.arrow} extra`);
  });
});
