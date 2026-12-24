import { DirectionProvider } from '@base-ui/react/direction-provider';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import floating from '../_shared/floating.module.css';
import { Combobox } from './Combobox';
import styles from './Combobox.module.css';

function OpenCombobox({ className = '' }: { className?: string }) {
  return (
    <Combobox.Root defaultValue="Organ" defaultOpen>
      <Combobox.InputGroup data-testid="group" className={className}>
        <Combobox.Input aria-label="Preset" className={className} />
        <Combobox.Clear data-testid="clear" className={className} />
        <Combobox.Trigger data-testid="trigger" className={className} />
      </Combobox.InputGroup>
      <Combobox.Popup data-testid="popup" className={className}>
        <Combobox.Empty data-testid="empty" className={className} />
        <Combobox.List data-testid="list" className={className}>
          <Combobox.Group data-testid="group-of-items" className={className}>
            <Combobox.GroupLabel data-testid="group-label" className={className}>
              Keys
            </Combobox.GroupLabel>
            <Combobox.Item data-testid="item" value="Organ" className={className}>
              Organ
            </Combobox.Item>
          </Combobox.Group>
          <Combobox.Separator data-testid="separator" className={className} />
          <Combobox.Item value="Choir">Choir</Combobox.Item>
        </Combobox.List>
      </Combobox.Popup>
    </Combobox.Root>
  );
}

describe('Combobox', () => {
  // Invariant: a consumer's className is added after each styled part's own class, never instead of
  // it. Breaks with `className ?? styles.x` on any part; no story passes a className.
  it('keeps each part’s own class when given a className', async () => {
    render(<OpenCombobox className="extra" />);
    const popup = await screen.findByTestId('popup');
    expect(screen.getByTestId('group').className).toBe(`${styles.inputGroup} extra`);
    expect(screen.getByLabelText('Preset').className).toBe(`${styles.input} extra`);
    expect(screen.getByTestId('clear').className).toBe(`${styles.clear} extra`);
    expect(screen.getByTestId('trigger').className).toBe(`${styles.trigger} extra`);
    expect(popup.className).toBe(`${floating.popup} ${styles.popup} extra`);
    expect(screen.getByTestId('empty').className).toBe(`${styles.empty} extra`);
    expect(screen.getByTestId('list').className).toBe(`${styles.list} extra`);
    expect(screen.getByTestId('group-of-items').className).toBe(`${styles.group} extra`);
    expect(screen.getByTestId('group-label').className).toBe(`${styles.groupLabel} extra`);
    expect(screen.getByTestId('item').className).toBe(`${styles.item} extra`);
    expect(screen.getByTestId('separator').className).toBe(`${styles.separator} extra`);
  });

  // Invariant: the clear and trigger buttons have a name of their own outside a field, and a
  // consumer's `aria-label` replaces it (to translate it). Breaks if the defaults are dropped (the
  // stories name the trigger through Field.Label, so axe never sees it bare) or if they are spread
  // after the consumer's props.
  it('names its buttons, and lets aria-label replace the names', () => {
    const { rerender } = render(
      <Combobox.Root defaultValue="Organ">
        <Combobox.InputGroup>
          <Combobox.Input aria-label="Preset" />
          <Combobox.Clear />
          <Combobox.Trigger />
        </Combobox.InputGroup>
      </Combobox.Root>,
    );
    expect(screen.getByRole('button', { name: 'Clear' })).toBeDefined();
    expect(screen.getByRole('button', { name: 'Show options' })).toBeDefined();
    rerender(
      <Combobox.Root defaultValue="Organ">
        <Combobox.InputGroup>
          <Combobox.Input aria-label="Preset" />
          <Combobox.Clear aria-label="Effacer" />
          <Combobox.Trigger aria-label="Afficher les options" />
        </Combobox.InputGroup>
      </Combobox.Root>,
    );
    expect(screen.getByRole('button', { name: 'Effacer' })).toBeDefined();
    expect(screen.getByRole('button', { name: 'Afficher les options' })).toBeDefined();
  });

  // Invariant: the positioner tells the CSS which direction Base UI resolved logical sides with
  // (`data-direction`, from Base UI's context, not from the page), and carries a right-to-left
  // context over as `dir`. Breaks if `data-direction` follows anything but Base UI's context, or the
  // `dir` line is dropped (the list would read left to right in <body>). The RightToLeft story
  // cannot catch these: its provider and its `dir="rtl"` wrapper agree.
  it('follows Base UI’s direction context', async () => {
    render(
      <DirectionProvider direction="rtl">
        <OpenCombobox />
      </DirectionProvider>,
    );
    const positioner = (await screen.findByTestId('popup')).parentElement;
    expect(positioner?.getAttribute('data-direction')).toBe('rtl');
    expect(positioner?.getAttribute('dir')).toBe('rtl');
  });
});
