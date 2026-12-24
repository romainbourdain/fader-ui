import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { DirectionProvider, useDirection } from './DirectionProvider';

// Shows the direction Base UI's context gives, where the `dir` the CSS follows also applies.
function Probe({ id }: { id: string }) {
  return <span data-testid={id}>{useDirection()}</span>;
}

describe('DirectionProvider', () => {
  // Invariant: one provider sets both directions, and they agree: the `dir` attribute that the CSS and
  // the text follow, and Base UI's context that the arrow keys, logical sides and swipes follow. A
  // nested left-to-right provider writes `dir="ltr"` too, not nothing, so it overrides a right-to-left page.
  // Breaks if the Base UI provider is dropped (layout mirrored, arrow keys not), if `dir` is dropped,
  // or if `dir` is only written for `rtl` as the popups do (a nested `ltr` part would stay mirrored).
  // Only this test: the stories cannot press arrow keys, and their screenshots show `dir`, not the context.
  it('gives the same direction to the dir attribute and to Base UI, nested ones included', () => {
    render(
      <>
        <Probe id="outside" />
        <DirectionProvider direction="rtl">
          <Probe id="rtl" />
          <DirectionProvider direction="ltr">
            <Probe id="ltr" />
          </DirectionProvider>
        </DirectionProvider>
      </>,
    );
    expect(screen.getByTestId('outside').textContent).toBe('ltr');
    expect(screen.getByTestId('outside').closest('[dir]')).toBeNull();
    for (const direction of ['rtl', 'ltr']) {
      const probe = screen.getByTestId(direction);
      expect(probe.textContent).toBe(direction);
      expect(probe.closest('[dir]')?.getAttribute('dir')).toBe(direction);
    }
  });
});
