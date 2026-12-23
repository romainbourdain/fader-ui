import { Field, Radio, RadioGroup } from 'fader-ui';

export default function FieldWithRadioGroup() {
  return (
    <Field.Root>
      <Field.Label>Bit depth</Field.Label>
      <RadioGroup defaultValue="24">
        <Field.Item>
          <Field.Label>
            <Radio value="16" />
            16-bit
          </Field.Label>
        </Field.Item>
        <Field.Item>
          <Field.Label>
            <Radio value="24" />
            24-bit
          </Field.Label>
        </Field.Item>
      </RadioGroup>
      <Field.Description>Applies to new recordings.</Field.Description>
    </Field.Root>
  );
}
