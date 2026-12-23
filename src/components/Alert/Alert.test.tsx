import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Alert } from './Alert';
import styles from './Alert.module.css';

describe('Alert', () => {
  // Invariant: a consumer's className is added after each part's own class, never instead of it.
  // Breaks with `className ?? styles.title` (or forwarding className as is) on any part; no story passes a className.
  it('keeps each part’s own class when given a className', () => {
    render(
      <Alert.Root data-testid="root" className="extra">
        <Alert.Title className="extra">Bounce finished</Alert.Title>
        <Alert.Description className="extra">Mix 3 is saved.</Alert.Description>
        <Alert.Actions data-testid="actions" className="extra" />
      </Alert.Root>,
    );
    expect(screen.getByTestId('root').className).toBe(`${styles.root} extra`);
    expect(screen.getByText('Bounce finished').className).toBe(`${styles.title} extra`);
    expect(screen.getByText('Mix 3 is saved.').className).toBe(`${styles.description} extra`);
    expect(screen.getByTestId('actions').className).toBe(`${styles.actions} extra`);
  });

  // Invariant: a status alert's icon is named by its status, so screen readers get what its colour
  // and shape show; a note's icon, and one given an empty label, stay hidden. Breaks if the icon is
  // always aria-hidden, if the tone-to-label map is off, or if `iconLabel=""` falls back to the
  // default (`||` for `??`). axe passes in every case, so no story catches it.
  it('names the icon by its status, unless it is a note or the label is empty', () => {
    const { rerender } = render(<Alert.Root tone="danger">Disk full</Alert.Root>);
    expect(screen.getByRole('img', { name: 'Error' })).toBeDefined();
    rerender(<Alert.Root tone="warning" iconLabel="Attention">Clipping</Alert.Root>);
    expect(screen.getByRole('img', { name: 'Attention' })).toBeDefined();
    rerender(<Alert.Root tone="success" iconLabel="">Saved</Alert.Root>);
    expect(screen.queryByRole('img')).toBeNull();
    rerender(<Alert.Root>Tempo follows the session</Alert.Root>);
    expect(screen.queryByRole('img')).toBeNull();
  });
});
