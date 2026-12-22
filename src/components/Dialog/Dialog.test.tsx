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
});
