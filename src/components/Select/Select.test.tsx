import { DirectionProvider } from '@base-ui/react/direction-provider';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import labelStyles from '../Label/Label.module.css';
import floating from '../_shared/floating.module.css';
import { Select } from './Select';
import styles from './Select.module.css';

function OpenSelect({ className = '' }: { className?: string }) {
  return (
    <Select.Root defaultValue="48000" defaultOpen>
      <Select.Label className={className}>Sample rate</Select.Label>
      <Select.Trigger data-testid="trigger" className={className}>
        <Select.Value data-testid="value" className={className} />
        <Select.Icon data-testid="icon" className={className} />
      </Select.Trigger>
      <Select.Popup data-testid="popup" className={className}>
        <Select.Group data-testid="group" className={className}>
          <Select.GroupLabel data-testid="group-label" className={className}>
            Common
          </Select.GroupLabel>
          <Select.Item data-testid="item" value="48000" className={className}>
            48 kHz
          </Select.Item>
        </Select.Group>
        <Select.Separator data-testid="separator" className={className} />
        <Select.Item value="96000">96 kHz</Select.Item>
      </Select.Popup>
    </Select.Root>
  );
}

describe('Select', () => {
  // Invariant: a consumer's className is added after each styled part's own class, never instead of
  // it, and the label keeps Label's look. Breaks with `className ?? styles.x` on any part, or if the
  // label stops carrying Label's class; no story passes a className.
  it('keeps each part’s own class when given a className', async () => {
    render(<OpenSelect className="extra" />);
    const popup = await screen.findByTestId('popup');
    expect(screen.getByText('Sample rate').className).toBe(`${labelStyles.root} ${styles.label} extra`);
    expect(screen.getByTestId('trigger').className).toBe(`${styles.trigger} extra`);
    expect(screen.getByTestId('value').className).toBe(`${styles.value} extra`);
    expect(screen.getByTestId('icon').className).toBe(`${styles.icon} extra`);
    expect(popup.className).toBe(`${floating.popup} ${styles.popup} extra`);
    expect(screen.getByTestId('group').className).toBe(`${styles.group} extra`);
    expect(screen.getByTestId('group-label').className).toBe(`${styles.groupLabel} extra`);
    expect(screen.getByTestId('item').className).toBe(`${styles.item} extra`);
    expect(screen.getByTestId('separator').className).toBe(`${styles.separator} extra`);
  });

  // Invariant: the positioner tells the CSS which direction Base UI resolved logical sides with
  // (`data-direction`, from Base UI's context, not from the page), and carries a right-to-left
  // context over as `dir`. Breaks if `data-direction` follows anything but Base UI's context, or the
  // `dir` line is dropped (the list would read left to right in <body>). The RightToLeft story
  // cannot catch these: its provider and its `dir="rtl"` wrapper agree.
  it('follows Base UI’s direction context', async () => {
    render(
      <DirectionProvider direction="rtl">
        <OpenSelect />
      </DirectionProvider>,
    );
    const positioner = (await screen.findByTestId('popup')).parentElement;
    expect(positioner?.getAttribute('data-direction')).toBe('rtl');
    expect(positioner?.getAttribute('dir')).toBe('rtl');
  });
});
