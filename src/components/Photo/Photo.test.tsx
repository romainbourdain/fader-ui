import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Photo, SWITCH_ON_INTERVAL } from './Photo';

afterEach(() => {
  vi.restoreAllMocks();
});

/** Makes every image report the given state, as a cached image does before its events are listened to. */
function stubImages(complete: boolean, naturalWidth: number) {
  vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(complete);
  vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(naturalWidth);
}

describe('Photo', () => {
  // Invariant: exactly one element carries the image's name in every status (the <img> while loading and once
  // loaded, the visible copy of the alt after an error), and with alt="" nothing is exposed after an error.
  // Breaking change: not hiding the failed <img> (two names), or rendering the copy without its role and name.
  // Only this test: axe sees one status per story and does not count names; jsdom never loads an image.
  it('gives the image one name in every status', () => {
    const { container, rerender } = render(<Photo src="lake.png" alt="Green hills above a lake" />);
    const root = container.firstElementChild as HTMLElement;
    const img = container.querySelector('img') as HTMLImageElement;

    expect(root.dataset['status']).toBe('loading');
    expect(screen.getAllByRole('img', { name: 'Green hills above a lake' })).toEqual([img]);

    fireEvent.load(img);
    expect(root.dataset['status']).toBe('loaded');
    expect(screen.getAllByRole('img', { name: 'Green hills above a lake' })).toEqual([img]);

    fireEvent.error(img);
    expect(root.dataset['status']).toBe('error');
    const named = screen.getAllByRole('img', { name: 'Green hills above a lake' });
    expect(named).toHaveLength(1);
    expect(named[0]).not.toBe(img);
    expect(named[0]?.textContent).toBe('Green hills above a lake');

    rerender(<Photo src="other.png" alt="" />);
    fireEvent.error(img);
    expect(root.dataset['status']).toBe('error');
    expect(screen.queryAllByRole('img')).toEqual([]);
  });

  // Invariant: an image that completed before the photo listened to it (cached, or server-rendered) gets its
  // status from the image itself, shows at once (its later load event does not switch a screen on over it),
  // and a new src starts loading again.
  // Breaking change: dropping the check on mount and on a new src, which leaves a cached photo "loading"
  // forever, or switching on for the load event the browser still fires for a cached image.
  // Only this test: the stories' images load after the photo mounts, through the events.
  it('reads an image that has already completed, and starts again on a new src', () => {
    stubImages(true, 400);
    const { container, rerender } = render(<Photo variant="screen" src="cached.png" alt="Tea" />);
    const root = container.firstElementChild as HTMLElement;
    const img = container.querySelector('img') as HTMLImageElement;
    expect(root.dataset['status']).toBe('loaded');
    fireEvent.load(img);
    expect((img.parentElement as HTMLElement).dataset['switchOn']).toBeUndefined();

    stubImages(false, 0);
    rerender(<Photo variant="screen" src="next.png" alt="Tea" />);
    expect(root.dataset['status']).toBe('loading');

    // Complete with no size and nothing to decode: broken.
    stubImages(true, 0);
    rerender(<Photo variant="screen" src="broken.png" alt="Tea" />);
    expect(root.dataset['status']).toBe('error');
  });

  // Invariant: the screen's switch-on starts on a load event, at most once per third of a second counted from
  // the start of the previous one (WCAG 2.3.1); an image that loads sooner shows at once.
  // Breaking change: measuring from the end of the previous switch-on, or dropping the limit.
  // Only this test: the visual tests run under reduced motion, where no switch-on plays.
  it('limits how often a screen switches on', () => {
    let now = 0;
    vi.spyOn(performance, 'now').mockImplementation(() => now);
    const { container, rerender } = render(<Photo variant="screen" src="a.png" alt="City at night" />);
    const img = container.querySelector('img') as HTMLImageElement;
    const screenWindow = img.parentElement as HTMLElement;

    fireEvent.load(img);
    expect(screenWindow.dataset['switchOn']).toBeDefined();

    now = SWITCH_ON_INTERVAL - 1;
    rerender(<Photo variant="screen" src="b.png" alt="City at night" />);
    fireEvent.load(img);
    expect(screenWindow.dataset['switchOn']).toBeUndefined();

    now = SWITCH_ON_INTERVAL;
    rerender(<Photo variant="screen" src="c.png" alt="City at night" />);
    fireEvent.load(img);
    expect(screenWindow.dataset['switchOn']).toBeDefined();
  });

  // Invariant: with a caption the root is a figure whose figcaption is its last child: browsers only name a
  // figure by a figcaption that is its direct first or last child (jsdom does not compute that name).
  // Breaking change: moving the caption inside the paper or the frame, or rendering the tape after it.
  // Only this test: axe does not check that a figure gets its name from its caption.
  it('is a figure captioned by its last child', () => {
    const { rerender } = render(<Photo src="lake.png" alt="Green hills above a lake" caption="Lake Orta, June" tape="corners" />);
    const figure = screen.getByRole('figure');
    expect(figure.lastElementChild?.tagName).toBe('FIGCAPTION');
    expect(figure.lastElementChild?.textContent).toBe('Lake Orta, June');

    rerender(<Photo src="lake.png" alt="Green hills above a lake" />);
    expect(screen.queryByRole('figure')).toBeNull();
  });
});
