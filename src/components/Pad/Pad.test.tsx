import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Pad } from './Pad';

// The strike lasts the press duration token, read from the pad's computed style (no stylesheet in jsdom).
const PRESS = 90;

describe('Pad', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    const real = window.getComputedStyle;
    vi.spyOn(window, 'getComputedStyle').mockImplementation((element) => {
      const style = real(element);
      return new Proxy(style, {
        get: (target, key) =>
          key === 'getPropertyValue' ? (name: string) => (name === '--fader-duration-press' ? `${PRESS}ms` : target.getPropertyValue(name)) : Reflect.get(target, key),
      });
    });
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  // Invariant: the mode picks the pattern: a momentary pad is a plain button with no pressed state at all,
  // even while held; a latching pad is a toggle button. Breaks if the parts are swapped, or the mode's
  // default changes, or the union forwards the wrong props.
  it('is a plain button when momentary and a toggle button when latching', () => {
    const onClick = vi.fn();
    const onPressedChange = vi.fn();
    render(
      <>
        <Pad onClick={onClick}>Kick</Pad>
        <Pad mode="latching" onPressedChange={onPressedChange}>
          Mute
        </Pad>
      </>,
    );
    const kick = screen.getByRole('button', { name: 'Kick' });
    const mute = screen.getByRole('button', { name: 'Mute' });

    fireEvent.keyDown(kick, { key: ' ' });
    expect(kick).not.toHaveAttribute('aria-pressed');
    fireEvent.keyUp(kick, { key: ' ' });
    fireEvent.click(kick);
    expect(onClick).toHaveBeenCalledTimes(1);

    expect(mute).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(mute);
    expect(mute).toHaveAttribute('aria-pressed', 'true');
    expect(onPressedChange).toHaveBeenCalledWith(true, expect.anything());
  });

  // Invariant: a press that slides off the pad is cancelled visibly: the pad rises and goes dark, and it
  // goes down again if the same press comes back. Breaks if the held state follows `:active`, which
  // stays on while the pointer is away, or ignores the pointer leaving.
  it('rises when the pointer slides off and goes down again when it comes back', () => {
    render(<Pad>Kick</Pad>);
    const pad = screen.getByRole('button');

    fireEvent.pointerDown(pad, { button: 0 });
    expect(pad).toHaveAttribute('data-held');
    fireEvent.pointerLeave(pad);
    expect(pad).not.toHaveAttribute('data-held');
    fireEvent.pointerEnter(pad);
    expect(pad).toHaveAttribute('data-held');

    // Released elsewhere on the page: the press is over, and a later pointer passing over does not hold it.
    fireEvent.pointerLeave(pad);
    fireEvent.pointerUp(window);
    fireEvent.pointerEnter(pad);
    expect(pad).not.toHaveAttribute('data-held');
  });

  // Invariant: an activation without a held phase (Enter, a click from script) still lights the pad for
  // the press duration, and a new strike restarts it from full. Breaks if the light only follows the
  // hold, or a restrike keeps the first strike's timer, so the light goes out early.
  it('strikes on an activation without a hold, and restarts on each strike', () => {
    render(<Pad>Kick</Pad>);
    const pad = screen.getByRole('button');

    fireEvent.keyDown(pad, { key: 'Enter' });
    fireEvent.click(pad, { detail: 0 });
    expect(pad).toHaveAttribute('data-struck');

    act(() => vi.advanceTimersByTime(PRESS - 30));
    fireEvent.click(pad, { detail: 0 });
    act(() => vi.advanceTimersByTime(PRESS - 30));
    expect(pad).toHaveAttribute('data-struck');
    act(() => vi.advanceTimersByTime(30));
    expect(pad).not.toHaveAttribute('data-struck');
  });

  // Invariant: a held Enter relights the pad on each key repeat without keeping it down; only its first
  // press takes the pad down. Breaks if repeats strike like a first press (key repeat is faster than a
  // strike, so the pad would stay down for as long as Enter is held).
  it('relights on each repeat of a held Enter without taking the pad down again', () => {
    render(<Pad>Kick</Pad>);
    const pad = screen.getByRole('button');

    fireEvent.keyDown(pad, { key: 'Enter' });
    fireEvent.click(pad, { detail: 0 });
    expect(pad).toHaveAttribute('data-struck', '');

    act(() => vi.advanceTimersByTime(PRESS));
    fireEvent.keyDown(pad, { key: 'Enter', repeat: true });
    fireEvent.click(pad, { detail: 0 });
    expect(pad).toHaveAttribute('data-struck', 'repeat');
  });

  // Invariant: the activation that ends a hold does not strike, so the pad rises as soon as it is
  // released, by Space or by the pointer. Breaks if every click strikes, which keeps the pad down after release.
  it('rises at once when a hold ends in an activation', () => {
    render(<Pad>Kick</Pad>);
    const pad = screen.getByRole('button');

    fireEvent.keyDown(pad, { key: ' ' });
    expect(pad).toHaveAttribute('data-held');
    fireEvent.keyUp(pad, { key: ' ' });
    fireEvent.click(pad, { detail: 0 });
    expect(pad).not.toHaveAttribute('data-held');
    expect(pad).not.toHaveAttribute('data-struck');

    fireEvent.pointerDown(pad, { button: 0 });
    fireEvent.pointerUp(pad, { button: 0 });
    fireEvent.click(pad, { detail: 1 });
    expect(pad).not.toHaveAttribute('data-held');
    expect(pad).not.toHaveAttribute('data-struck');
  });
});
