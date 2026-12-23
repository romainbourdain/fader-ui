import { Checkbox, Field } from 'fader-ui';

export default function CheckboxInvalid() {
  return (
    <Field.Root invalid>
      <Field.Label style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
        <Checkbox />
        I own the rights to this sample
      </Field.Label>
      <Field.Error match>Confirm before uploading.</Field.Error>
    </Field.Root>
  );
}
