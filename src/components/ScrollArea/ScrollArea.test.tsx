import { DirectionProvider } from '@base-ui/react/direction-provider';
import { fireEvent, render, screen } from '@testing-library/react';
import type { ComponentProps } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ScrollArea } from './ScrollArea';

function Area(props: ComponentProps<typeof ScrollArea.Viewport>) {
  return (
    <ScrollArea.Root>
      <ScrollArea.Viewport data-testid="viewport" {...props}>
        <ScrollArea.Content>Notes</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar keepMounted data-testid="scrollbar">
        <ScrollArea.Thumb />
      </ScrollArea.Scrollbar>
    </ScrollArea.Root>
  );
}

describe('ScrollArea', () => {
  // Invariant: a viewport named with `aria-label` or `aria-labelledby` is a `region` (announced by its
  // name when it takes focus), an unnamed one gets no role (an unnamed region is an error), and a
  // `role` the consumer passes wins. Breaks if the role is always set, never set, keyed on one of the
  // two name attributes only, or spread before the consumer's props. Only this test: every story names
  // its viewport with `aria-label`, and axe reports neither a missing role nor `aria-labelledby` alone.
  it('is a region only when it is named', () => {
    const { rerender } = render(<Area aria-label="Session notes" />);
    expect(screen.getByRole('region', { name: 'Session notes' })).toBe(screen.getByTestId('viewport'));

    rerender(
      <>
        <h2 id="notes">Notes</h2>
        <Area aria-labelledby="notes" />
      </>,
    );
    expect(screen.getByRole('region', { name: 'Notes' })).toBe(screen.getByTestId('viewport'));

    rerender(<Area />);
    expect(screen.getByTestId('viewport').hasAttribute('role')).toBe(false);

    rerender(<Area aria-label="Session notes" role="log" />);
    expect(screen.getByTestId('viewport').getAttribute('role')).toBe('log');
  });

  // Invariant: the viewport tells the CSS which direction Base UI measured the inline overflow edges
  // in (`data-direction`, from Base UI's context, not from the page), so the inline fade runs the same
  // way. Breaks if it is read from the page's `dir` or hard-coded: on an RTL page without a provider,
  // Base UI measures from the left while the fade would start on the right. Only this test: the
  // RightToLeft story's provider and its `dir="rtl"` wrapper agree.
  it("follows Base UI's direction context, not the page's dir", () => {
    const { unmount } = render(
      <DirectionProvider direction="rtl">
        <Area />
      </DirectionProvider>,
    );
    expect(screen.getByTestId('viewport').getAttribute('data-direction')).toBe('rtl');
    unmount();

    document.documentElement.dir = 'rtl';
    try {
      render(<Area />);
      expect(screen.getByTestId('viewport').getAttribute('data-direction')).toBe('ltr');
    } finally {
      document.documentElement.removeAttribute('dir');
    }
  });

  // Invariant: a consumer's callback ref on the viewport or a scrollbar (both merged with our own)
  // keeps React 19's contract: the cleanup it returns runs on unmount, and it is never called with
  // `null` instead. Breaks if the merge calls the consumer's ref with `null` and drops its cleanup,
  // which leaks what the ref attached. Only this test: no story passes a ref.
  it("runs the cleanup a consumer's callback ref returns", () => {
    const calls: string[] = [];
    const track = (part: string) => (node: HTMLDivElement | null) => {
      calls.push(`${part} ${node ? 'attached' : 'null'}`);
      return () => {
        calls.push(`${part} cleaned up`);
      };
    };
    const viewportRef = track('viewport');
    const scrollbarRef = track('scrollbar');
    const { unmount } = render(
      <ScrollArea.Root>
        <ScrollArea.Viewport ref={viewportRef}>
          <ScrollArea.Content>Notes</ScrollArea.Content>
        </ScrollArea.Viewport>
        <ScrollArea.Scrollbar keepMounted ref={scrollbarRef}>
          <ScrollArea.Thumb />
        </ScrollArea.Scrollbar>
      </ScrollArea.Root>,
    );
    unmount();
    expect(calls.toSorted()).toEqual(['scrollbar attached', 'scrollbar cleaned up', 'viewport attached', 'viewport cleaned up']);
  });

  describe('when a scrollbar changes length', () => {
    // jsdom has no layout and no ResizeObserver: a stand-in records what each observer watches.
    const observers: { callback: ResizeObserverCallback; targets: Element[] }[] = [];
    beforeEach(() => {
      vi.stubGlobal(
        'ResizeObserver',
        class {
          private entry: { callback: ResizeObserverCallback; targets: Element[] };
          constructor(callback: ResizeObserverCallback) {
            this.entry = { callback, targets: [] };
            observers.push(this.entry);
          }
          observe(target: Element) {
            this.entry.targets.push(target);
          }
          unobserve() {}
          disconnect() {
            this.entry.targets = [];
          }
        },
      );
    });
    afterEach(() => {
      vi.unstubAllGlobals();
      observers.length = 0;
    });

    // Invariant: the scroll event a scrollbar sends the viewport when its length changes (so Base UI
    // places the thumb again) reaches Base UI only, never the consumer's `onScroll`, while real scrolls
    // still do. Breaks if the filter is dropped (every mount and corner resize would look like a scroll
    // to the consumer) or catches every scroll. Only this test: no story passes `onScroll`.
    it("keeps the re-measure scroll event from the consumer's onScroll", () => {
      const onScroll = vi.fn();
      render(<Area onScroll={onScroll} />);
      const viewport = screen.getByTestId('viewport');
      const scrollbar = screen.getByTestId('scrollbar');
      const watching = observers.filter((o) => o.targets.includes(scrollbar));
      expect(watching).toHaveLength(1);
      const [watcher] = watching;

      const dispatched = vi.spyOn(viewport, 'dispatchEvent');
      watcher?.callback([], {} as ResizeObserver);
      expect(dispatched).toHaveBeenCalledWith(expect.objectContaining({ type: 'scroll' }));
      expect(onScroll).not.toHaveBeenCalled();

      fireEvent.scroll(viewport);
      expect(onScroll).toHaveBeenCalledTimes(1);
    });
  });
});
