import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Input } from '../Input';
import labelStyles from '../Label/Label.module.css';
import { Field } from './Field';
import styles from './Field.module.css';

describe('Field', () => {
  // Invariant: an error without children shows the validation message Base UI passes in, next to our
  // icon. Breaks if our render function drops Base UI's children for its own (the message would be
  // empty); every story with a visible error passes its own text, except one that needs a blur.
  it('shows the validation message when the error has no children', () => {
    render(
      <Field.Root validationMode="onBlur" validate={() => 'Use 8 characters or fewer.'}>
        <Field.Label>Bus name</Field.Label>
        <Input defaultValue="Drum bus 2" />
        <Field.Error data-testid="error" />
      </Field.Root>,
    );
    const input = screen.getByRole('textbox', { name: 'Bus name' });
    fireEvent.focus(input);
    fireEvent.blur(input);
    expect(screen.getByTestId('error').textContent).toBe('Use 8 characters or fewer.');
    expect(input.getAttribute('aria-describedby')).toContain(screen.getByTestId('error').id);
  });

  // Invariant: the field's label keeps Label's class and the field's own, then the consumer's. Breaks
  // if className is forwarded as is (the label would lose its place in the field) or the label stops
  // rendering through Label; no story passes a className.
  it('gives its label the Label class, its own class and a consumer className', () => {
    render(
      <Field.Root>
        <Field.Label className="extra">Tempo</Field.Label>
        <Input />
      </Field.Root>,
    );
    expect(screen.getByText('Tempo').className).toBe(`${labelStyles.root} ${styles.label} extra`);
  });
});
