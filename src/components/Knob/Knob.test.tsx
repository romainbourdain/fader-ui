import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Knob, type KnobRootProps } from './Knob';
import styles from './Knob.module.css';

function renderKnob(props: KnobRootProps = {}) {
  render(
    <Knob.Root data-testid="root" {...props}>
      <Knob.Dial aria-label="Gain" />
    </Knob.Root>,
  );
  const input = screen.getByRole('slider', { name: 'Gain' });
  const dial = input.parentElement as HTMLElement;
  return { input, dial, root: screen.getByTestId('root') };
}

/** Presses on the dial at the origin and moves the pointer through each point, without releasing. */
function drag(dial: HTMLElement, ...points: [number, number][]) {
  fireEvent.pointerDown(dial, { button: 0, clientX: 0, clientY: 0 });
  for (const [clientX, clientY] of points) fireEvent.pointerMove(dial, { clientX, clientY });
}

describe('Knob', () => {
  // jsdom, like a browser, refuses to capture a pointer it has not seen pressed; fired events have none.
  beforeEach(() => {
    vi.spyOn(Element.prototype, 'setPointerCapture').mockImplementation(() => undefined);
  });

  // Invariant: dragging is linear, not angular: right and up turn it up and add up, about 200 px
  // sweeps the range whatever the size, the value snaps to the step, and at an end the extra travel
  // is dropped so dragging back responds at once. Breaks with a swapped axis or sign, travel
  // measured from the press point (a dead zone past the end), or a missing snap; only this test drags.
  it('turns with linear drag, snaps to the step and has no dead zone at the ends', () => {
    const onValueChange = vi.fn();
    const { input, dial } = renderKnob({ defaultValue: 50, step: 5, onValueChange });

    drag(
      dial,
      [20, 0], // right 20 px: +10
      [20, -20], // up 20 px: +10
      [30, -30], // right 10 and up 10 together: +10
      [31, -30], // 1 px: +0.5, below half a step, no change
      [200, -30], // far past the maximum
      [190, -30], // back 10 px: -5 at once
      [190, 170], // down 200 px: the whole range, to the minimum
    );

    expect(onValueChange.mock.calls.map(([value]) => value)).toEqual([60, 70, 80, 100, 95, 0]);
    expect(onValueChange.mock.calls.every(([, details]) => details.reason === 'drag')).toBe(true);
    expect(input).toHaveAttribute('aria-valuenow', '0');
  });

  // Invariant: pressing grabs the knob without changing the value; the root carries data-dragging
  // only while the pointer is down; a drag commits once on release, only if it changed the value.
  // Breaks if the press sets a value, the commit fires on every move or on an unchanged drag, or
  // dragging is never cleared; the Dragging story only shows the pressed state.
  it('grabs without a change and commits once when the drag ends', () => {
    const onValueChange = vi.fn();
    const onValueCommitted = vi.fn();
    const { input, dial, root } = renderKnob({ defaultValue: 50, onValueChange, onValueCommitted });

    drag(dial);
    expect(root).toHaveAttribute('data-dragging');
    expect(input).toHaveFocus();
    fireEvent.pointerUp(dial);
    expect(root).not.toHaveAttribute('data-dragging');
    expect(onValueChange).not.toHaveBeenCalled();
    expect(onValueCommitted).not.toHaveBeenCalled();

    drag(dial, [10, 0], [20, 0]);
    fireEvent.pointerUp(dial);
    fireEvent.lostPointerCapture(dial);
    expect(onValueChange).toHaveBeenCalledTimes(2);
    expect(onValueCommitted).toHaveBeenCalledTimes(1);
    expect(onValueCommitted.mock.calls[0]?.[0]).toBe(60);
    expect(onValueCommitted.mock.calls[0]?.[1].reason).toBe('drag');
  });

  // Invariant: a consumer's cancel() keeps the value during a drag, as it does for Base UI's own
  // changes. Breaks if the dial sets the value without checking isCanceled; Base UI only guards keys.
  it('keeps the value when a drag is cancelled', () => {
    const cancelled = renderKnob({ defaultValue: 50, onValueChange: (_, details) => details.cancel() });
    drag(cancelled.dial, [40, 0]);
    fireEvent.pointerUp(cancelled.dial);
    expect(cancelled.input).toHaveAttribute('aria-valuenow', '50');
  });

  // Invariant: a disabled knob does not drag. Breaks if the dial's pointer handling skips the
  // disabled check; Base UI only disables its keys and the input.
  it('ignores the pointer when disabled', () => {
    const onValueChange = vi.fn();
    const { dial, root } = renderKnob({ defaultValue: 50, disabled: true, onValueChange });
    drag(dial, [40, 0]);
    expect(root).not.toHaveAttribute('data-dragging');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  // Invariant: Base UI's own changes (keys) go through the root's value: an uncontrolled knob turns,
  // and a controlled one reports the change and keeps its value prop. Breaks if onValueChange
  // reaches Base UI directly (keys stop turning an uncontrolled knob), or a controlled value is
  // overwritten; every story is uncontrolled and static.
  it('turns with the keys whether uncontrolled or controlled', () => {
    const onValueChange = vi.fn();
    const uncontrolled = renderKnob({ defaultValue: 50 });
    fireEvent.keyDown(uncontrolled.input, { key: 'ArrowRight' });
    expect(uncontrolled.input).toHaveAttribute('aria-valuenow', '51');
    cleanup();

    const controlled = renderKnob({ value: 50, onValueChange });
    fireEvent.keyDown(controlled.input, { key: 'ArrowUp' });
    expect(onValueChange.mock.calls[0]?.[0]).toBe(51);
    expect(onValueChange.mock.calls[0]?.[1].reason).toBe('keyboard');
    expect(controlled.input).toHaveAttribute('aria-valuenow', '50');
  });

  // Invariant: one pointer turns the knob at a time. Breaks if a second press restarts the drag, so
  // the first drag's commit is lost; only this test presses twice.
  it('keeps the first drag when a second pointer presses', () => {
    const onValueCommitted = vi.fn();
    const { dial } = renderKnob({ defaultValue: 50, onValueCommitted });
    fireEvent.pointerDown(dial, { button: 0, pointerId: 1, clientX: 0, clientY: 0 });
    fireEvent.pointerMove(dial, { pointerId: 1, clientX: 40, clientY: 0 });
    fireEvent.pointerDown(dial, { button: 0, pointerId: 2, clientX: 0, clientY: 0 });
    fireEvent.pointerUp(dial, { pointerId: 2 });
    fireEvent.pointerUp(dial, { pointerId: 1 });
    expect(onValueCommitted).toHaveBeenCalledTimes(1);
    expect(onValueCommitted.mock.calls[0]?.[0]).toBe(70);
  });

  // Invariant: the dial keeps a consumer's style and none of the position Base UI gives a thumb on a
  // straight track. Breaks if the dial's render drops the consumer's style or keeps Base UI's; no
  // story passes a style, and Base UI's position would only move the hidden input.
  it('keeps the consumer style on the dial without a thumb position', () => {
    render(
      <Knob.Root defaultValue={50}>
        <Knob.Dial aria-label="Gain" style={{ marginBlock: '1rem' }} />
      </Knob.Root>,
    );
    const dial = screen.getByRole('slider', { name: 'Gain' }).parentElement as HTMLElement;
    expect(dial.style.marginBlock).toBe('1rem');
    expect(dial.style.position).toBe('');
  });

  // Invariant: one formatValue on the root gives the readout and aria-valuetext the same text.
  // Breaks if Value or Dial stops reading the root's function; no story or axe rule sees it.
  it('says the same value in the readout and to screen readers', () => {
    render(
      <Knob.Root defaultValue={-12} min={-60} max={6} formatValue={(v) => `${v} dB`}>
        <Knob.Dial />
        <Knob.Label>Gain</Knob.Label>
        <Knob.Value data-testid="value" />
      </Knob.Root>,
    );
    expect(screen.getByTestId('value').textContent).toBe('-12 dB');
    expect(screen.getByRole('slider', { name: 'Gain' })).toHaveAttribute('aria-valuetext', '-12 dB');
  });

  // Invariant: every part adds a consumer's className after its own, never instead of it. Breaks if
  // one part forwards className to Base UI as is; no story passes one.
  it('keeps each part own class when given a className', () => {
    render(
      <Knob.Root defaultValue={50} className="x-root" data-testid="root">
        <Knob.Dial className="x-dial" />
        <Knob.Label className="x-label">Volume</Knob.Label>
        <Knob.Value className="x-value" data-testid="value" />
      </Knob.Root>,
    );
    const parts = {
      root: screen.getByTestId('root'),
      dial: screen.getByRole('slider').parentElement as HTMLElement,
      label: screen.getByText('Volume'),
      value: screen.getByTestId('value'),
    };
    for (const [part, element] of Object.entries(parts)) {
      expect(element.className, part).toBe(`${styles[part]} x-${part}`);
    }
  });
});
