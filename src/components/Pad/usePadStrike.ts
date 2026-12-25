import type { Button } from '@base-ui/react/button';
import { useEffect, useRef, useState, type ComponentProps } from 'react';

type HandlerName = 'onPointerDown' | 'onPointerUp' | 'onPointerEnter' | 'onPointerLeave' | 'onKeyDown' | 'onKeyUp' | 'onBlur' | 'onClick';
/** The consumer's own handlers, called before the pad's. Base UI passes them its own event type. */
export type PadStrikeHandlers = Pick<ComponentProps<typeof Button>, HandlerName>;
type EventOf<N extends HandlerName> = Parameters<NonNullable<PadStrikeHandlers[N]>>[0];

/** The press duration token, in ms, as the element sees it (a consumer may override it); 0 without the stylesheet. */
function pressDuration(element: Element): number {
  const value = getComputedStyle(element).getPropertyValue('--fader-duration-press').trim();
  const amount = Number.parseFloat(value);
  if (!Number.isFinite(amount)) return 0;
  return value.endsWith('ms') ? amount : amount * 1000;
}

/**
 * The pad's two lit states (pad spec, *Interaction and keyboard*):
 *
 * - `held`: the pointer is down over the pad, or Space is held. It ends when the pointer slides off
 *   (the pad rises and goes dark; the browser then fires nothing if it is released outside) and comes
 *   back if the same press returns over the pad.
 * - `struck`: a short strike, for an activation that had no held phase (Enter, or a click from script).
 *   It lasts the press duration and restarts from full on each strike. `'press'` takes the pad down
 *   and lights it; `'repeat'`, for the key repeats of a held Enter, only relights it, so a held Enter
 *   does not keep the pad down (only Space and the pointer hold it).
 *
 * An activation that ends a hold does not strike: the pad rises at once on release.
 */
export function usePadStrike(own: PadStrikeHandlers) {
  const [held, setHeld] = useState(false);
  const [struck, setStruck] = useState<false | 'press' | 'repeat'>(false);
  // A pointer press that started on the pad and has not been released yet (anywhere).
  const pointerPress = useRef(false);
  const spaceHeld = useRef(false);
  // The click that follows is a key repeat of a held Enter.
  const enterRepeat = useRef(false);
  // The next click ends a hold the user already saw, so it does not strike.
  const endsHold = useRef(false);
  const strikeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const releaseListener = useRef<(() => void) | undefined>(undefined);

  useEffect(
    () => () => {
      clearTimeout(strikeTimer.current);
      releaseListener.current?.();
    },
    [],
  );

  const handlers = {
    onPointerDown(event: EventOf<'onPointerDown'>) {
      own.onPointerDown?.(event);
      endsHold.current = false;
      if (event.button !== 0) return;
      pointerPress.current = true;
      setHeld(true);
      // The release can happen anywhere on the page: listen for it there, once.
      releaseListener.current?.();
      const release = () => {
        pointerPress.current = false;
        setHeld(false);
        releaseListener.current?.();
      };
      window.addEventListener('pointerup', release);
      window.addEventListener('pointercancel', release);
      releaseListener.current = () => {
        window.removeEventListener('pointerup', release);
        window.removeEventListener('pointercancel', release);
        releaseListener.current = undefined;
      };
    },
    onPointerUp(event: EventOf<'onPointerUp'>) {
      own.onPointerUp?.(event);
      // Released over the pad while it was down: the click that follows ends this hold.
      if (pointerPress.current && held) endsHold.current = true;
    },
    onPointerEnter(event: EventOf<'onPointerEnter'>) {
      own.onPointerEnter?.(event);
      if (pointerPress.current) setHeld(true);
    },
    onPointerLeave(event: EventOf<'onPointerLeave'>) {
      own.onPointerLeave?.(event);
      if (pointerPress.current) setHeld(false);
    },
    onKeyDown(event: EventOf<'onKeyDown'>) {
      own.onKeyDown?.(event);
      endsHold.current = false;
      enterRepeat.current = event.key === 'Enter' && event.repeat;
      if (event.key === ' ' && !event.repeat) {
        spaceHeld.current = true;
        setHeld(true);
      }
    },
    onKeyUp(event: EventOf<'onKeyUp'>) {
      own.onKeyUp?.(event);
      if (event.key === ' ' && spaceHeld.current) {
        spaceHeld.current = false;
        endsHold.current = true;
        setHeld(false);
      }
    },
    onBlur(event: EventOf<'onBlur'>) {
      own.onBlur?.(event);
      if (spaceHeld.current) {
        spaceHeld.current = false;
        setHeld(false);
      }
    },
    onClick(event: EventOf<'onClick'>) {
      own.onClick?.(event);
      const repeat = enterRepeat.current;
      enterRepeat.current = false;
      if (endsHold.current) {
        endsHold.current = false;
        return;
      }
      clearTimeout(strikeTimer.current);
      setStruck(repeat ? 'repeat' : 'press');
      strikeTimer.current = setTimeout(() => setStruck(false), pressDuration(event.currentTarget));
    },
  };

  return { held, struck, handlers };
}
