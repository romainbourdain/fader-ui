import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Field } from '../Field';
import { RotarySelector, type RotarySelectorPosition, type RotarySelectorProps } from './RotarySelector';
import styles from './RotarySelector.module.css';

const level: RotarySelectorPosition<string>[] = [
  { value: 'off', legend: 'Off' },
  { value: 'low', legend: 'Low' },
  { value: 'mid', legend: 'Mid' },
  { value: 'high', legend: 'High' },
];

function renderSelector(props: Partial<RotarySelectorProps<string>> = {}) {
  const { container } = render(<RotarySelector label="Level" positions={level} {...props} />);
  const collar = container.querySelector(`.${styles.collar}`) as HTMLElement;
  return { collar, group: screen.getByRole('radiogroup', { name: 'Level' }) };
}

const checked = () => screen.getByRole('radio', { checked: true });

/** Presses on the cap at the origin and moves the pointer through each point, without releasing. */
function drag(collar: HTMLElement, ...points: [number, number][]) {
  fireEvent.pointerDown(collar, { button: 0, clientX: 0, clientY: 0 });
  for (const [clientX, clientY] of points) fireEvent.pointerMove(collar, { clientX, clientY });
}

describe('RotarySelector', () => {
  // jsdom, like a browser, refuses to capture a pointer it has not seen pressed; fired events have none.
  beforeEach(() => {
    vi.spyOn(Element.prototype, 'setPointerCapture').mockImplementation(() => undefined);
  });

  // Invariant: a rotary switch always has a position: with no value given, the first enabled one is
  // selected (a disabled first position is passed over). Breaks if the default is dropped (Base UI
  // then selects nothing) or ignores `disabled`; the Default story would still show a pointer at the
  // first tick, because the cap falls back to it, so only this test sees the radio left unchecked.
  it('selects the first enabled position when given no value', () => {
    render(<RotarySelector aria-label="Range" positions={[{ value: 'a', legend: 'A', disabled: true }, ...level]} />);
    expect(checked()).toHaveAccessibleName('Off');
  });

  // Invariant: the drag is linear with detents: right and up add up, about 32 px per position, each
  // position reached fires once (even when one move crosses two), disabled positions are skipped, the
  // drag stops at the ends without wrapping and with no dead zone, and the position reached takes
  // focus. Breaks with a swapped sign, a missing clamp (a dead zone or a wrap), a jump that skips
  // onValueChange for a crossed position, or a detent on a disabled position; only this test drags.
  it('clicks through each enabled position as it is dragged, and stops at the ends', () => {
    const onValueChange = vi.fn();
    const positions = level.map((p) => (p.value === 'mid' ? { ...p, disabled: true } : p));
    const { collar } = renderSelector({ positions, defaultValue: 'off', onValueChange });

    drag(
      collar,
      [10, 0], // right 10 px: under half a detent, no change
      [40, -30], // right 30 and up 30 together, in one move: Low, then over the disabled Mid to High
      [300, -30], // far past the last position
      [290, -30], // back 10 px: not yet half a detent
      [290, -20], // down 10 px more: half a detent back from the end at once (no dead zone), over Mid to Low
    );

    expect(onValueChange.mock.calls.map(([value]) => value)).toEqual(['low', 'high', 'low']);
    expect(checked()).toHaveAccessibleName('Low');
    expect(checked()).toHaveFocus();
  });

  // Invariant: a drag that starts on a position that cannot be selected (a disabled one, set by the
  // app) leaves it only after half a detent of travel, towards an enabled position that way, with no
  // dead zone on the way back. Breaks if the start is rounded to a neighbour (the first jitter of a
  // click on the cap would select it) or the travel is clamped to the ends before the first detent.
  it('leaves a disabled starting position only after half a detent', () => {
    const onValueChange = vi.fn();
    const positions = level.map((p) => (p.value === 'off' ? { ...p, disabled: true } : p));
    const { collar } = renderSelector({ positions, value: 'off', onValueChange });

    drag(
      collar,
      [1, 0], // a 1 px jitter: nothing
      [-40, 0], // left 41 px: no enabled position counter-clockwise, nothing
      [-24, 0], // right 16 px: half a detent from the start, to Low (no dead zone from the left)
    );
    expect(onValueChange.mock.calls.map(([value]) => value)).toEqual(['low']);

    // From a disabled position in the middle, counter-clockwise too: half a detent left, to Low.
    fireEvent.pointerUp(collar);
    onValueChange.mockClear();
    const middle = level.map((p) => (p.value === 'mid' ? { ...p, disabled: true } : p));
    const { collar: second } = renderSelector({ positions: middle, value: 'mid', onValueChange, label: 'Middle' });
    drag(second, [-1, 0], [-16, 0]);
    expect(onValueChange.mock.calls.map(([value]) => value)).toEqual(['low']);
  });

  // Invariant: pressing the cap grabs it without changing the position and focuses the selected
  // radio; the root carries data-dragging only while the pointer is down; a consumer's cancel() keeps
  // the position during a drag, as Base UI keeps it for a click. Breaks if the press selects, the
  // dragging flag is never cleared, or the drag sets the value without checking isCanceled.
  it('grabs without a change, and keeps the position when the change is cancelled', () => {
    const onValueChange = vi.fn((_value: string, details: { cancel: () => void }) => details.cancel());
    const { collar, group } = renderSelector({ defaultValue: 'low', onValueChange });

    drag(collar);
    expect(group).toHaveAttribute('data-dragging');
    expect(checked()).toHaveAccessibleName('Low');
    expect(checked()).toHaveFocus();

    fireEvent.pointerMove(collar, { clientX: 40, clientY: 0 });
    fireEvent.pointerUp(collar);
    expect(onValueChange).toHaveBeenCalledWith('mid', expect.objectContaining({ reason: 'none' }));
    expect(checked()).toHaveAccessibleName('Low');
    expect(group).not.toHaveAttribute('data-dragging');
  });

  // Invariant: a disabled or read-only selector does not turn when its cap is dragged. Breaks if the
  // drag stops checking the group's state (Base UI only guards its own clicks and keys); the Disabled
  // and ReadOnly stories never drag.
  it.each([{ disabled: true }, { readOnly: true }])('does not turn when %o', (state) => {
    const onValueChange = vi.fn();
    const { collar, group } = renderSelector({ defaultValue: 'low', onValueChange, ...state });
    drag(collar, [100, 0]);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(group).not.toHaveAttribute('data-dragging');
  });

  // Invariant: inside a field, the field's label names the group and each legend still names its own
  // radio. Breaks if the radios lose their explicit aria-labelledby: Base UI then names every radio
  // after the field's label. Axe still passes (every radio keeps a name), so no story catches it.
  it('names each position after its legend inside a field', () => {
    render(
      <Field.Root>
        <Field.Label>Mode</Field.Label>
        <RotarySelector positions={level} />
      </Field.Root>,
    );
    expect(screen.getByRole('radiogroup', { name: 'Mode' })).toBeTruthy();
    expect(screen.getAllByRole('radio').map((radio) => radio.textContent)).toEqual(['Off', 'Low', 'Mid', 'High']);
    for (const name of ['Off', 'Low', 'Mid', 'High']) expect(screen.getByRole('radio', { name })).toBeTruthy();
  });
});
