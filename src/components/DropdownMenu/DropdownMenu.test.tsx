import { DirectionProvider } from '@base-ui/react/direction-provider';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import floating from '../_shared/floating.module.css';
import { DropdownMenu } from './DropdownMenu';
import styles from './DropdownMenu.module.css';

function OpenMenu({ className = '' }: { className?: string }) {
  return (
    <DropdownMenu.Root defaultOpen>
      <DropdownMenu.Trigger>Track</DropdownMenu.Trigger>
      <DropdownMenu.Popup data-testid="popup" className={className}>
        <DropdownMenu.Item data-testid="item" className={className}>
          Duplicate
        </DropdownMenu.Item>
        <DropdownMenu.LinkItem data-testid="link-item" href="#help" className={className}>
          Help
        </DropdownMenu.LinkItem>
        <DropdownMenu.Group data-testid="group" className={className}>
          <DropdownMenu.GroupLabel data-testid="group-label" className={className}>
            Show
          </DropdownMenu.GroupLabel>
          <DropdownMenu.CheckboxItem data-testid="checkbox-item" className={className}>
            Meters
          </DropdownMenu.CheckboxItem>
        </DropdownMenu.Group>
        <DropdownMenu.Separator data-testid="separator" className={className} />
        <DropdownMenu.RadioGroup data-testid="radio-group" defaultValue="bars" className={className}>
          <DropdownMenu.RadioItem data-testid="radio-item" value="bars" className={className}>
            Bars
          </DropdownMenu.RadioItem>
        </DropdownMenu.RadioGroup>
        <DropdownMenu.SubmenuRoot>
          <DropdownMenu.SubmenuTrigger data-testid="submenu-trigger" className={className}>
            Send to
          </DropdownMenu.SubmenuTrigger>
        </DropdownMenu.SubmenuRoot>
      </DropdownMenu.Popup>
    </DropdownMenu.Root>
  );
}

describe('DropdownMenu', () => {
  // Invariant: a consumer's className is added after each styled part's own classes, never instead
  // of them, and the popup keeps the shared floating glass class. Breaks with `className ?? styles.x`
  // on any part, or if the popup drops `floating.popup`; no story passes a className.
  it('keeps each part’s own class when given a className', async () => {
    render(<OpenMenu className="extra" />);
    const popup = await screen.findByTestId('popup');
    expect(popup.className).toBe(`${floating.popup} ${styles.popup} extra`);
    for (const id of ['item', 'link-item', 'checkbox-item', 'radio-item', 'submenu-trigger']) {
      expect(screen.getByTestId(id).className).toBe(`${styles.item} extra`);
    }
    expect(screen.getByTestId('group').className).toBe(`${styles.group} extra`);
    expect(screen.getByTestId('radio-group').className).toBe(`${styles.group} extra`);
    expect(screen.getByTestId('group-label').className).toBe(`${styles.groupLabel} extra`);
    expect(screen.getByTestId('separator').className).toBe(`${styles.separator} extra`);
  });

  // Invariant: the positioner tells the CSS which direction Base UI resolved logical sides with
  // (`data-direction`, from Base UI's context, not from the page), and carries a right-to-left
  // context over as `dir`. Breaks if `data-direction` follows anything but Base UI's context (the
  // gap and the submenu chevron would point the wrong way), or the `dir` line is dropped. The
  // RightToLeft story cannot catch these: its provider and its `dir="rtl"` wrapper agree.
  it('follows Base UI’s direction context', async () => {
    render(
      <DirectionProvider direction="rtl">
        <OpenMenu />
      </DirectionProvider>,
    );
    const positioner = (await screen.findByTestId('popup')).parentElement;
    expect(positioner?.className).toBe(`${floating.positioner} ${styles.positioner}`);
    expect(positioner?.getAttribute('data-direction')).toBe('rtl');
    expect(positioner?.getAttribute('dir')).toBe('rtl');
  });
});
