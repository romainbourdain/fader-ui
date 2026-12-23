import { DirectionProvider } from '@base-ui/react/direction-provider';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import buttonStyles from '../Button/Button.module.css';
import { Toast, type ToastManager, type ToastPlacement, type ToastRootProps } from './Toast';
import styles from './Toast.module.css';

function Toasts(props: Omit<ToastRootProps, 'toast'>) {
  const { toasts } = Toast.useManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast} {...props}>
      <Toast.Title className="extra" />
      <Toast.Description className="extra" />
      <Toast.Action className="extra" />
      <Toast.Close className="extra" />
    </Toast.Root>
  ));
}

function setup({ placement, rtl = false, ...props }: { placement?: ToastPlacement; rtl?: boolean } & Omit<ToastRootProps, 'toast'> = {}) {
  const manager: ToastManager = Toast.createManager();
  render(
    <DirectionProvider direction={rtl ? 'rtl' : 'ltr'}>
      <Toast.Provider toastManager={manager}>
        <Toast.Viewport {...(placement ? { placement } : {})}>
          <Toasts {...props} />
        </Toast.Viewport>
      </Toast.Provider>
    </DirectionProvider>,
  );
  return manager;
}

/** Drags the toast by `dx` CSS pixels sideways and lets go. */
function swipe(element: HTMLElement, dx: number) {
  fireEvent.pointerDown(element, { pointerId: 1, button: 0, clientX: 100, clientY: 100 });
  fireEvent.pointerMove(element, { pointerId: 1, clientX: 100 + dx / 2, clientY: 100 });
  fireEvent.pointerMove(element, { pointerId: 1, clientX: 100 + dx, clientY: 100 });
  fireEvent.pointerUp(element, { pointerId: 1, clientX: 100 + dx, clientY: 100 });
}

describe('Toast', () => {
  // Invariant: a toast's `type` picks its tone, and a status toast's icon is named by its status;
  // any other type (or none) is a neutral note whose icon stays hidden. Breaks if the tone is read
  // from the wrong field, or an unknown type is looked up as is (no glyph: the toast fails to
  // render). The stories only use the known types, and axe passes either way.
  it('takes its tone from the toast type, and falls back to a neutral note', async () => {
    const manager = setup();
    act(() => {
      manager.add({ id: 'a', type: 'danger', title: 'Disk full', timeout: 0 });
    });
    const toast = await screen.findByRole('dialog', { name: 'Disk full' });
    expect(toast.dataset['tone']).toBe('danger');
    expect(screen.getByRole('img', { name: 'Error' })).toBeDefined();

    act(() => {
      manager.add({ id: 'a', type: 'loading', title: 'Bouncing', timeout: 0 });
    });
    await waitFor(() => expect(toast.dataset['tone']).toBe('neutral'));
    expect(screen.queryByRole('img')).toBeNull();
  });

  // Invariant: by default a toast is swiped away towards its viewport's side (`start` and `end`
  // read in the writing direction), not in Base UI's fixed down-or-right. Breaks if the placement
  // stops reaching the toast, if `start`/`end` are mapped to fixed sides, or if a consumer's
  // `swipeDirection` no longer wins. No story can swipe.
  it('is swiped away towards the side its viewport sits on', async () => {
    const manager = setup({ placement: 'top-start' });
    act(() => {
      manager.add({ id: 'a', title: 'Saved', timeout: 0 });
    });
    const toast = await screen.findByRole('dialog', { name: 'Saved' });
    swipe(toast, 120);
    expect(toast.hasAttribute('data-ending-style')).toBe(false);
    swipe(toast, -120);
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Saved' })).toBeNull());
  });

  // Invariant: the same rule read right to left (`start` is the right side), and a consumer's own
  // `swipeDirection` wins over the placement's. Breaks with a fixed `start` = left, or with the
  // placement's directions applied over the prop.
  it('is swiped towards the start in right-to-left, and follows its own swipeDirection', async () => {
    const rtl = setup({ placement: 'bottom-start', rtl: true });
    act(() => {
      rtl.add({ id: 'a', title: 'Saved', timeout: 0 });
    });
    swipe(await screen.findByRole('dialog', { name: 'Saved' }), 120);
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Saved' })).toBeNull());

    const own = setup({ placement: 'bottom-start', swipeDirection: 'right' });
    act(() => {
      own.add({ id: 'b', title: 'Clipping', timeout: 0 });
    });
    swipe(await screen.findByRole('dialog', { name: 'Clipping' }), 120);
    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'Clipping' })).toBeNull());
  });

  // Invariant: a consumer's className is added after each part's own classes, and the action and
  // close button keep Button's class (they render through it). Breaks if the close button's render
  // function drops the class Base UI hands it, or with `className ?? styles.x` on any part; no
  // story passes a className.
  it('keeps each part’s own classes when given a className', async () => {
    const manager = setup({ className: 'extra' });
    act(() => {
      manager.add({ id: 'a', title: 'Export failed', description: 'Not written.', actionProps: { children: 'Retry' }, timeout: 0 });
    });
    const toast = await screen.findByRole('dialog', { name: 'Export failed' });
    expect(toast.className).toMatch(new RegExp(`\\b${styles.root} extra$`));
    expect(screen.getByText('Export failed').className).toBe(`${styles.title} extra`);
    expect(screen.getByText('Not written.').className).toBe(`${styles.description} extra`);
    expect(screen.getByText('Retry').className).toBe(`${buttonStyles.root} ${styles.action} extra`);
    const close = toast.querySelector(`.${styles.close}`);
    expect(close?.className).toBe(`${buttonStyles.root} ${styles.close} extra`);
  });
});
