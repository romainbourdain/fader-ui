import { DirectionProvider } from '@base-ui/react/direction-provider';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Dialog } from './Dialog';
import styles from './Dialog.module.css';

describe('Dialog', () => {
  // Invariant: a consumer's className is added after each styled part's own class, never instead of
  // it. Breaks with `className ?? styles.popup` on any part; no story passes a className.
  it('keeps each part’s own class when given a className', async () => {
    render(
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Backdrop data-testid="backdrop" className="extra" />
          <Dialog.Popup data-testid="popup" className="extra">
            <Dialog.Title data-testid="title" className="extra">Bounce</Dialog.Title>
            <Dialog.Description data-testid="description" className="extra">Renders the mix.</Dialog.Description>
            <Dialog.Actions data-testid="actions" className="extra">
              <Dialog.Close>Cancel</Dialog.Close>
            </Dialog.Actions>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>,
    );
    expect((await screen.findByTestId('backdrop')).className).toBe(`${styles.backdrop} extra`);
    expect(screen.getByTestId('popup').className).toBe(`${styles.popup} extra`);
    expect(screen.getByTestId('title').className).toBe(`${styles.title} extra`);
    expect(screen.getByTestId('description').className).toBe(`${styles.description} extra`);
    expect(screen.getByTestId('actions').className).toBe(`${styles.actions} extra`);
  });

  // Invariant: the popup carries a right-to-left context from Base UI's provider over as `dir`
  // (the portal leaves the container whose `dir` it would inherit), and sets no `dir` without one,
  // so the page's own applies. Breaks if the `dir` line is dropped (an RTL app that sets `dir` on a
  // container gets a left-to-right dialog) or if `dir` is always set (an RTL page without a provider
  // gets left-to-right text). The RightToLeft story cannot catch these: its dialog stays inside the
  // `dir="rtl"` element.
  it('takes its direction from Base UI\'s provider, and leaves the page\'s dir alone without one', async () => {
    const dialog = (
      <Dialog.Root defaultOpen>
        <Dialog.Portal>
          <Dialog.Popup data-testid="popup">
            <Dialog.Title>Bounce</Dialog.Title>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    );
    const { unmount } = render(<DirectionProvider direction="rtl">{dialog}</DirectionProvider>);
    expect((await screen.findByTestId('popup')).getAttribute('dir')).toBe('rtl');
    unmount();

    render(dialog);
    expect((await screen.findByTestId('popup')).hasAttribute('dir')).toBe(false);
  });
});
