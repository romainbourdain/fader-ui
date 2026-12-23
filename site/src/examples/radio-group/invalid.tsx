import { Field, Radio, RadioGroup } from 'fader-ui';

export default function RadioGroupInvalid() {
  return (
    <Field.Root invalid>
      <Field.Label>Bounce format</Field.Label>
      <RadioGroup>
        <Field.Item>
          <Field.Label>
            <Radio value="wav" />
            WAV
          </Field.Label>
        </Field.Item>
        <Field.Item>
          <Field.Label>
            <Radio value="flac" />
            FLAC
          </Field.Label>
        </Field.Item>
      </RadioGroup>
      <Field.Error match>Pick a format before bouncing.</Field.Error>
    </Field.Root>
  );
}
