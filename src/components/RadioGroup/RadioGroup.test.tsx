import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Field } from '../Field';
import { Label } from '../Label';
import { Radio, RadioGroup } from './RadioGroup';
import styles from './RadioGroup.module.css';

describe('RadioGroup', () => {
  // Invariant: a consumer's className is added after ours on the group and on each radio, never
  // instead of it. Breaks if className is forwarded to Base UI as is (the layout or the circle would
  // lose all its styles); no story passes one.
  it('keeps its own classes when given a className', () => {
    render(
      <RadioGroup aria-label="Rate" className="extra-group">
        <Radio value="a" aria-label="A" className="extra-radio" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radiogroup', { name: 'Rate' }).className).toBe(`${styles.group} extra-group`);
    expect(screen.getByRole('radio', { name: 'A' }).className).toBe(`${styles.radio} extra-radio`);
  });

  // Invariant: in a field, the field's label names the group and each option's Field.Item label names
  // its radio. Breaks if Field.Item stops giving its option a label scope of its own (rendering a plain
  // div, say): the field's label and the options' labels then share one scope and the names get mixed
  // up (tried: the group lost its name). Axe still passes (every part keeps some name), so no story
  // catches it.
  it('names the group after the field and each radio after its own label', () => {
    render(
      <Field.Root>
        <Field.Label>Sample rate</Field.Label>
        <RadioGroup defaultValue="48">
          <Field.Item>
            <Field.Label>
              <Radio value="44" />
              44.1 kHz
            </Field.Label>
          </Field.Item>
          <Field.Item>
            <Label>
              <Radio value="48" />
              48 kHz
            </Label>
          </Field.Item>
        </RadioGroup>
      </Field.Root>,
    );
    expect(screen.getByRole('radiogroup', { name: 'Sample rate' })).toBeTruthy();
    expect(screen.getByRole('radio', { name: '44.1 kHz' })).toBeTruthy();
    expect(screen.getByRole('radio', { name: '48 kHz', checked: true })).toBeTruthy();
  });
});
