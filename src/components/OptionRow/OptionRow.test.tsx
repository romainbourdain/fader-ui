import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { Checkbox } from '../Checkbox';
import { Field } from '../Field';
import { Radio, RadioGroup } from '../RadioGroup';
import { OptionRow } from './OptionRow';
import styles from './OptionRow.module.css';

describe('OptionRow', () => {
  // Invariant: the title alone is the control's name and the description is its description, for a radio
  // and for a checkbox. Breaks if the title or the description is rendered as a plain element, or if the
  // row becomes a label round all three (the name would then carry the description); axe only sees a
  // control with no name at all.
  it('names the control by its title and describes it by its description', () => {
    render(
      <>
        <Field.Root>
          <RadioGroup aria-label="Format">
            <OptionRow.Root>
              <Radio value="flac" />
              <OptionRow.Title>FLAC</OptionRow.Title>
              <OptionRow.Description>Lossless at about half the size.</OptionRow.Description>
            </OptionRow.Root>
            <OptionRow.Root>
              <Radio value="mp3" />
              <OptionRow.Title>MP3</OptionRow.Title>
              <OptionRow.Description>Small.</OptionRow.Description>
            </OptionRow.Root>
          </RadioGroup>
        </Field.Root>
        <Field.Root>
          <OptionRow.Root>
            <Checkbox />
            <OptionRow.Title>Export the stems</OptionRow.Title>
            <OptionRow.Description>One file per bus.</OptionRow.Description>
          </OptionRow.Root>
        </Field.Root>
      </>,
    );
    expect(screen.getByRole('radio', { name: 'FLAC', description: 'Lossless at about half the size.' })).toBeTruthy();
    expect(screen.getByRole('radio', { name: 'MP3', description: 'Small.' })).toBeTruthy();
    expect(screen.getByRole('checkbox', { name: 'Export the stems', description: 'One file per bus.' })).toBeTruthy();
  });

  // Invariant: the row's `disabled` reaches the control it holds, which the row's look is read from.
  // Breaks if the root stops being a field item (a plain element would drop the prop on the floor and
  // the row would only look disabled); the Disabled story looks the same either way.
  it('disables the control it holds', () => {
    render(
      <Field.Root>
        <OptionRow.Root disabled>
          <Checkbox />
          <OptionRow.Title>Export the stems</OptionRow.Title>
        </OptionRow.Root>
      </Field.Root>,
    );
    expect(screen.getByRole('checkbox', { name: 'Export the stems' }).getAttribute('aria-disabled')).toBe('true');
  });

  // Invariant: a row outside a Field.Root fails with a message that names OptionRow, not with Base UI's
  // "FieldRootContext is missing". Breaks if the check is dropped, or if it moves after the Base UI part
  // (which throws first); every story and example has a Field.Root, so nothing else sees it.
  it('says by name that it needs a Field.Root', () => {
    const logged = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() =>
      render(
        <OptionRow.Root>
          <Checkbox />
          <OptionRow.Title>Export the stems</OptionRow.Title>
        </OptionRow.Root>,
      ),
    ).toThrow(/OptionRow must be placed inside <Field\.Root>/);
    logged.mockRestore();
  });

  // Invariant: each part keeps its own class before the consumer's. Breaks if className is forwarded as
  // is (the part would lose its look); no story passes a className.
  it('keeps its own classes before a consumer className', () => {
    render(
      <Field.Root>
        <OptionRow.Root className="row" data-testid="row">
          <Checkbox />
          <OptionRow.Title className="title">Export the stems</OptionRow.Title>
          <OptionRow.Description className="description">One file per bus.</OptionRow.Description>
        </OptionRow.Root>
      </Field.Root>,
    );
    expect(screen.getByTestId('row').className).toBe(`${styles.root} row`);
    expect(screen.getByText('Export the stems').className).toBe(`${styles.title} title`);
    expect(screen.getByText('One file per bus.').className).toBe(`${styles.description} description`);
  });
});
