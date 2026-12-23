import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { FlipClock } from './FlipClock';
import styles from './FlipClock.module.css';

/** The characters drawn at rest, one per tile (the static upper halves), left to right. */
const drawn = () => [...document.querySelectorAll(`.${styles.tile} > [data-half='top']:not(.${styles.flap})`)].map((half) => half.textContent).join('|');
const flaps = () => document.querySelectorAll(`.${styles.flap}`).length;
const liveRegion = () => document.querySelector('[aria-live]');

/** Lets pending flips end (jsdom runs no animations, so a flip ends as soon as its promise settles). */
const settle = () => act(async () => {});

interface FakeAnimation {
  finished: Promise<void>;
  finish: () => void;
  updatePlaybackRate: (rate: number) => void;
}

/** Stands in for Web Animations, which jsdom lacks: each flap gets one animation that runs until the test finishes it. */
function fakeAnimations() {
  const animations = new Map<Element, FakeAnimation>();
  const rates: number[] = [];
  Element.prototype.getAnimations = function (this: Element) {
    return [...this.querySelectorAll(`.${styles.flap}`)].map((flap) => {
      let animation = animations.get(flap);
      if (!animation) {
        let finish = () => {};
        const finished = new Promise<void>((resolve) => (finish = resolve));
        animation = { finished, finish, updatePlaybackRate: (rate) => rates.push(rate) };
        animations.set(flap, animation);
      }
      return animation;
    }) as unknown as Animation[];
  };
  return {
    rates,
    finishAll: () =>
      act(async () => {
        for (const animation of animations.values()) animation.finish();
      }),
    restore: () => {
      delete (Element.prototype as Partial<Element>).getAnimations;
    },
  };
}

describe('FlipClock', () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  // Invariant: digits, "-" and space take a tile each, ":" and "." take none, and any other character
  // is a blank tile while the text alternative reads it as a space (it follows the value as drawn),
  // with one development warning per set of unsupported characters, not one per value. Breaks if a
  // separator becomes a tile, an unsupported character is dropped (the layout shifts), the text
  // alternative reads the raw value, or the warning follows every tick; no story renders an
  // unsupported character, and a screenshot cannot tell a dropped blank tile from a narrower value.
  it('draws one tile per digit, minus or space, and reads the value as drawn', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { rerender } = render(<FlipClock value="-1:2a.4" label="Reading" />);
    rerender(<FlipClock value="-1:2a.3" label="Reading" />);
    expect(drawn()).toBe('−|1|2| |3');
    expect(document.querySelectorAll(`.${styles.separator}`)).toHaveLength(2);
    const group = screen.getByRole('group', { name: 'Reading' });
    expect(group).toHaveTextContent('-1:2 .3');
    expect(console.warn).toHaveBeenCalledOnce();
  });

  // Invariant: the drawing is hidden from assistive technology and the value is exposed once, as
  // text that is not live, or as `valueText` when given; `role="timer"` replaces the group. Breaks
  // if the tiles lose aria-hidden (the value is read twice, digit by digit) or the text node becomes
  // live; axe accepts both, so no story catches it.
  it('exposes the value once as plain text, and hides the drawing', () => {
    const { rerender } = render(<FlipClock value="0042" label="Tasks" />);
    const group = screen.getByRole('group', { name: 'Tasks' });
    expect(group.querySelector(`.${styles.bezel}`)).toHaveAttribute('aria-hidden', 'true');
    // The only text outside the hidden drawing.
    const text = group.querySelector(`:scope > .${styles.text}`);
    expect(text).toHaveTextContent(/^0042$/);
    expect(group.querySelectorAll(`:scope > :not([aria-hidden])`)).toHaveLength(1);
    expect(liveRegion()).toBeNull();
    rerender(<FlipClock value="0042" valueText="42 tasks done" role="timer" label="Tasks" />);
    expect(screen.getByRole('timer', { name: 'Tasks' })).toContainElement(text as HTMLElement);
    expect(text).toHaveTextContent(/^42 tasks done$/);
  });

  // Invariant: only tiles whose character changed flip, and they stagger from the rightmost
  // leftwards. Breaks if every tile flips on any change, or the stagger runs left to right; visual
  // tests run under reduced motion and never see a flip.
  it('flips only the changed tiles, the rightmost first', async () => {
    const { rerender } = render(<FlipClock value="07:59" label="Clock" />);
    expect(flaps()).toBe(0);
    rerender(<FlipClock value="08:00" label="Clock" />);
    const tiles = [...document.querySelectorAll<HTMLElement>(`.${styles.tile}`)];
    const flipping = tiles.map((tile) => tile.querySelectorAll(`.${styles.flap}`).length > 0);
    expect(flipping).toEqual([false, true, true, true]);
    const orders = tiles.map((tile) => tile.style.getPropertyValue('--_order'));
    expect(orders.slice(1)).toEqual(['2', '1', '0']);
    await settle();
    expect(flaps()).toBe(0);
    expect(drawn()).toBe('0|8|0|0');
  });

  // Invariant: the first render, a change of length, `flip={false}` and reduced motion show the new
  // value with no flip. Breaks if a length change flips the tiles that kept their position, or the
  // reduced-motion query is ignored (the CSS fallback hides the flaps, but the old lower halves would
  // stay drawn until the flip's end).
  it('changes characters at once on a new length, with flipping off and under reduced motion', () => {
    const { rerender, unmount } = render(<FlipClock value="09" label="Count" />);
    rerender(<FlipClock value="010" label="Count" />);
    expect(flaps()).toBe(0);
    rerender(<FlipClock value="011" label="Count" flip={false} />);
    expect(flaps()).toBe(0);
    expect(drawn()).toBe('0|1|1');
    unmount();

    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduce'), addEventListener() {}, removeEventListener() {} }));
    try {
      const reduced = render(<FlipClock value="1" label="Count" />);
      reduced.rerender(<FlipClock value="2" label="Count" />);
      expect(flaps()).toBe(0);
      expect(drawn()).toBe('2');
    } finally {
      vi.unstubAllGlobals();
    }
  });

  // Invariant: a change during a flip is not queued: the flip runs faster, and at its end the tile
  // flips once to the latest character, dropping the ones in between. Breaks if a new value restarts
  // the flip from the half-turned character, or each value flips in turn; only motion shows it, which
  // the visual tests (under reduced motion) never see.
  it('hurries an interrupted flip, then flips once to the latest character', async () => {
    const animations = fakeAnimations();
    try {
      const flapText = () => [...document.querySelectorAll(`.${styles.flap}`)].map((flap) => flap.textContent).join('');
      const { rerender } = render(<FlipClock value="1" label="Count" />);
      rerender(<FlipClock value="2" label="Count" />);
      expect(animations.rates).toEqual([]);
      rerender(<FlipClock value="3" label="Count" />);
      rerender(<FlipClock value="4" label="Count" />);
      // Still the first flip, 1 to 2, now faster.
      expect(flapText()).toBe('12');
      expect(animations.rates.length).toBeGreaterThan(0);
      expect(Math.min(...animations.rates)).toBeGreaterThan(1);
      await animations.finishAll();
      // Then a single flip, 2 to 4.
      expect(flapText()).toBe('24');
      await animations.finishAll();
      expect(flaps()).toBe(0);
      expect(drawn()).toBe('4');
    } finally {
      animations.restore();
    }
  });

  // Invariant: with `announce="polite"`, the live region exists empty from the first render, says a
  // value once it has been steady for a second, at most once every five seconds with the latest
  // value, and is emptied after it has spoken or been turned off; the initial value is never
  // announced. Breaks if every change is written at once (a running counter would speak on every
  // step), the throttle drops the latest value, or the region keeps its text (browse mode reads the
  // value twice, or a region turned on again starts filled).
  it('announces politely: a second after the value settles, at most every five seconds', () => {
    vi.useFakeTimers();
    const { rerender } = render(<FlipClock value="10" announce="polite" label="Score" />);
    const region = liveRegion();
    expect(region).toHaveAttribute('aria-live', 'polite');
    expect(region).toBeEmptyDOMElement();

    rerender(<FlipClock value="11" announce="polite" label="Score" />);
    act(() => vi.advanceTimersByTime(900));
    expect(region).toBeEmptyDOMElement();
    act(() => vi.advanceTimersByTime(100));
    expect(region).toHaveTextContent('11');
    act(() => vi.advanceTimersByTime(2000));
    expect(region).toBeEmptyDOMElement();

    // A counter that keeps changing every half second never settles: it is said five seconds after
    // its first unannounced change, with its latest value.
    for (let v = 12; v <= 21; v++) {
      expect(region).toBeEmptyDOMElement();
      rerender(<FlipClock value={String(v)} announce="polite" label="Score" />);
      act(() => vi.advanceTimersByTime(500));
    }
    expect(region).toHaveTextContent(/^21$/);

    // Turned off and on again before the region was emptied: it comes back empty.
    rerender(<FlipClock value="21" label="Score" />);
    rerender(<FlipClock value="21" announce="polite" label="Score" />);
    expect(liveRegion()).toBeEmptyDOMElement();
  });
});
