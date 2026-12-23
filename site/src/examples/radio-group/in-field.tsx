import { Field, Radio, RadioGroup } from 'fader-ui';

export default function RadioGroupInField() {
  return (
    <Field.Root>
      <Field.Label>Sample rate</Field.Label>
      <RadioGroup defaultValue="48000">
        <Field.Item>
          <Field.Label>
            <Radio value="44100" />
            44.1 kHz
          </Field.Label>
        </Field.Item>
        <Field.Item>
          <Field.Label>
            <Radio value="48000" />
            48 kHz
          </Field.Label>
        </Field.Item>
      </RadioGroup>
      <Field.Description>Applies to new recordings.</Field.Description>
    </Field.Root>
  );
}
