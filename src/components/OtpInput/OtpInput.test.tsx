import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Field } from '../Field';
import { OtpInput } from './OtpInput';

describe('OtpInput', () => {
  // Invariant: in a field, the first box takes the field's label and each later box its position, so a
  // screen reader tells the boxes apart. Breaks if the render override is dropped or applied to the first
  // box (Base UI then names every box after the label, or the first box loses it); no story checks names.
  it('names the first box after the field and the others by position', () => {
    render(
      <Field.Root>
        <Field.Label>Verification code</Field.Label>
        <OtpInput.Root length={3}>
          <OtpInput.Input />
          <OtpInput.Input />
          <OtpInput.Input />
        </OtpInput.Root>
      </Field.Root>,
    );
    // getByRole throws when several boxes share a name.
    expect(screen.getByRole('textbox', { name: 'Verification code' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Character 2 of 3' })).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Character 3 of 3' })).toBeInTheDocument();
  });

  // Invariant: a box given its own name (a translation) keeps it instead of the English default.
  // Breaks if the default is applied whatever the props; no story passes a name.
  it('keeps a name given to a box', () => {
    render(
      <Field.Root>
        <Field.Label>Code</Field.Label>
        <OtpInput.Root length={2}>
          <OtpInput.Input />
          <OtpInput.Input aria-label="Caractère 2 sur 2" />
        </OtpInput.Root>
      </Field.Root>,
    );
    expect(screen.getByRole('textbox', { name: 'Caractère 2 sur 2' })).toBeInTheDocument();
  });
});
