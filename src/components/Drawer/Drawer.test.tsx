import { DirectionProvider } from '@base-ui/react/direction-provider';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Drawer } from './Drawer';
import styles from './Drawer.module.css';

describe('Drawer', () => {
  // Invariant: a consumer's className is added after each styled part's own class, never instead of
  // it. Breaks with `className ?? styles.popup` on any part; no story passes a className.
  it('keeps each part’s own class when given a className', async () => {
    render(
      <Drawer.Root defaultOpen>
        <Drawer.Portal>
          <Drawer.Backdrop data-testid="backdrop" className="extra" />
          <Drawer.Popup data-testid="popup" className="extra">
            <Drawer.Title data-testid="title" className="extra">Export</Drawer.Title>
            <Drawer.Description data-testid="description" className="extra">Writes the mix.</Drawer.Description>
            <Drawer.Actions data-testid="actions" className="extra">
              <Drawer.Close>Cancel</Drawer.Close>
            </Drawer.Actions>
          </Drawer.Popup>
        </Drawer.Portal>
      </Drawer.Root>,
    );
    expect((await screen.findByTestId('backdrop')).className).toBe(`${styles.backdrop} extra`);
    expect(screen.getByTestId('popup').className).toBe(`${styles.popup} extra`);
    expect(screen.getByTestId('title').className).toBe(`${styles.title} extra`);
    expect(screen.getByTestId('description').className).toBe(`${styles.description} extra`);
    expect(screen.getByTestId('actions').className).toBe(`${styles.actions} extra`);
  });

  // Invariant: `Drawer.Popup` renders Base UI's viewport around the popup (without it Base UI turns
  // the swipe off) and its content part around the children (so a mouse drag on
  // the text selects it instead of moving the drawer). Breaks if either wrapper is dropped from
  // `Popup`; the stories look the same without them.
  it('puts the popup in Base UI’s viewport and its children in the content part', async () => {
    render(
      <Drawer.Root defaultOpen>
        <Drawer.Portal>
          <Drawer.Popup data-testid="popup">
            <Drawer.Title data-testid="title">Export</Drawer.Title>
          </Drawer.Popup>
        </Drawer.Portal>
      </Drawer.Root>,
    );
    const popup = await screen.findByTestId('popup');
    const content = screen.getByTestId('title').closest('[data-drawer-content]');
    expect(content).not.toBeNull();
    expect(popup.contains(content)).toBe(true);
    // Base UI's viewport renders a plain element; ours is the one that carries the viewport class.
    expect(popup.parentElement?.className).toBe(styles.viewport);
  });

  // Invariant: the popup carries a right-to-left context from Base UI's provider over as `dir`
  // (the portal leaves the container whose `dir` it would inherit), and sets no `dir` without one,
  // so the page's own applies. Breaks if the `dir` line is dropped (an RTL app that sets `dir` on a
  // container gets a left-to-right drawer) or if `dir` is always set (an RTL page without a provider
  // gets left-to-right text). The RightToLeft story cannot catch these: its drawer stays inside the
  // `dir="rtl"` element.
  it('takes its direction from Base UI\'s provider, and leaves the page\'s dir alone without one', async () => {
    const drawer = (
      <Drawer.Root defaultOpen>
        <Drawer.Portal>
          <Drawer.Popup data-testid="popup">
            <Drawer.Title>Export</Drawer.Title>
          </Drawer.Popup>
        </Drawer.Portal>
      </Drawer.Root>
    );
    const { unmount } = render(<DirectionProvider direction="rtl">{drawer}</DirectionProvider>);
    expect((await screen.findByTestId('popup')).getAttribute('dir')).toBe('rtl');
    unmount();

    render(drawer);
    expect((await screen.findByTestId('popup')).hasAttribute('dir')).toBe(false);
  });
});
