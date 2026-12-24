import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Label } from '../Label';
import { LeverSwitch } from './LeverSwitch';
import styles from './LeverSwitch.module.css';

describe('LeverSwitch', () => {
  // Invariant: the light follows Base UI's checked state, also when the switch is uncontrolled and
  // toggled by the user. Breaks if the light is wired to the `checked` or `defaultChecked` prop
  // instead of the state; the stories only render the initial state, so no screenshot sees it.
  it('lights the light while on, as the user toggles it', () => {
    render(<LeverSwitch light aria-label="Bypass" />);
    const control = screen.getByRole('switch', { name: 'Bypass' });
    // The Led is the only part inside the switch with a tone.
    const light = () => control.querySelector('[data-tone]');
    expect(light()).not.toBeNull();
    expect(light()?.hasAttribute('data-lit')).toBe(false);
    fireEvent.click(control);
    expect(control.getAttribute('aria-checked')).toBe('true');
    expect(light()?.hasAttribute('data-lit')).toBe(true);
    fireEvent.click(control);
    expect(light()?.hasAttribute('data-lit')).toBe(false);
  });

  // Invariant: the legends are drawing, never part of the switch's name: a wrapping label names it
  // with its own text only. Breaks if the drawing loses its aria-hidden wrapper (the label's name
  // would read "On Off Phantom power"); axe accepts that name, so no story catches it.
  it('keeps the legends out of the accessible name', () => {
    render(
      <Label>
        <LeverSwitch checkedLegend="On" uncheckedLegend="Off" />
        Phantom power
      </Label>,
    );
    expect(screen.getByRole('switch').textContent).toContain('On');
    expect(screen.getByRole('switch', { name: 'Phantom power' })).not.toBeNull();
  });

  // Invariant: a consumer's className is added after ours, on the switch itself. Breaks if
  // className is forwarded to Base UI as is (the switch would lose its styles) or lands on an
  // inner part; no story passes one.
  it('keeps its own class when given a className', () => {
    render(<LeverSwitch aria-label="Power" className="extra" />);
    expect(screen.getByRole('switch', { name: 'Power' }).className).toBe(`${styles.root} extra`);
  });
});
