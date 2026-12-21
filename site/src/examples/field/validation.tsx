import { Field, Input } from 'fader-ui';

export default function FieldValidation() {
  return (
    <Field.Root
      validationMode="onBlur"
      validate={(value) => (String(value).length > 8 ? ['Use 8 characters or fewer.', 'Letters and digits only, no spaces.'] : null)}
      style={{ inlineSize: '20rem', maxInlineSize: '100%' }}
    >
      <Field.Label>Bus name</Field.Label>
      <Input defaultValue="Drum bus 2" />
      <Field.Error />
    </Field.Root>
  );
}
