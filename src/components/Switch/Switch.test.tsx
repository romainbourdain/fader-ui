import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Switch } from './Switch';
import styles from './Switch.module.css';

describe('Switch', () => {
  // Invariant: the light follows Base UI's checked state, also when the switch is uncontrolled and
  // toggled by the user. Breaks if the light is wired to the `checked` or `defaultChecked` prop
  // instead of the state; the stories only render the initial state, so no screenshot sees it.
  it('lights the light while on, as the user toggles it', () => {
    render(<Switch light aria-label="Monitor" />);
    const control = screen.getByRole('switch', { name: 'Monitor' });
    // The Led is the only part inside the switch with a tone (the root's own data-tone is not a descendant).
    const light = () => control.querySelector('[data-tone]');
    expect(light()).not.toBeNull();
    expect(light()?.hasAttribute('data-lit')).toBe(false);
    fireEvent.click(control);
    expect(control.getAttribute('aria-checked')).toBe('true');
    expect(light()?.hasAttribute('data-lit')).toBe(true);
    fireEvent.click(control);
    expect(light()?.hasAttribute('data-lit')).toBe(false);
  });

  // Invariant: a consumer's className is added after ours, on the switch itself. Breaks if
  // className is forwarded to Base UI as is (the switch would lose its styles) or lands on an
  // inner part; no story passes one.
  it('keeps its own class when given a className', () => {
    render(<Switch aria-label="Auto-save" className="extra" />);
    expect(screen.getByRole('switch', { name: 'Auto-save' }).className).toBe(`${styles.root} extra`);
  });
});
