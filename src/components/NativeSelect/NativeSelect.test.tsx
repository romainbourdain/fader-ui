import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Field } from '../Field';
import { NativeSelect } from './NativeSelect';
import styles from './NativeSelect.module.css';

describe('NativeSelect', () => {
  // Invariant: a consumer's className (after ours) and style go on the outer box, so the chevron
  // follows a width set there, and every other prop reaches the <select>. Breaks if the props are
  // spread on the box (the select would lose its name and value), className replaces our class, or
  // style is left in the select's props; no story passes a className or a style.
  it('puts className and style on its box and the other props on the select', () => {
    render(
      <NativeSelect aria-label="Sample rate" name="rate" defaultValue="b" className="extra" style={{ inlineSize: '12rem' }}>
        <option value="a">A</option>
        <option value="b">B</option>
      </NativeSelect>,
    );
    const select = screen.getByRole('combobox', { name: 'Sample rate' });
    expect(select.getAttribute('name')).toBe('rate');
    expect((select as HTMLSelectElement).value).toBe('b');
    expect(select.parentElement?.className).toBe(`${styles.root} extra`);
    expect(select.parentElement?.style.inlineSize).toBe('12rem');
    expect(select.getAttribute('style')).toBeNull();
  });

  // Invariant: in a field, the <select> itself is the control the field validates, so `required`
  // with the placeholder chosen again shows the error and marks the select invalid. Breaks if a plain
  // <select> replaces Base UI's field control (the field would check nothing); no story changes,
  // blurs or submits a required select.
  it('is the control its field validates', () => {
    render(
      <Field.Root validationMode="onBlur">
        <Field.Label>Sample rate</Field.Label>
        <NativeSelect required defaultValue="48000">
          <option value="">Choose a rate</option>
          <option value="48000">48 kHz</option>
        </NativeSelect>
        <Field.Error match="valueMissing" data-testid="error">
          Choose a rate.
        </Field.Error>
      </Field.Root>,
    );
    const select = screen.getByRole('combobox', { name: 'Sample rate' });
    expect(screen.queryByTestId('error')).toBeNull();
    fireEvent.focus(select);
    fireEvent.change(select, { target: { value: '' } });
    fireEvent.blur(select);
    expect(screen.getByTestId('error').textContent).toBe('Choose a rate.');
    expect(select.hasAttribute('data-invalid')).toBe(true);
  });
});
