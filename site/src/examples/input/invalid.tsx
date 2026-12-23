import { Field, Input } from 'fader-ui';

export default function InputInvalid() {
  return (
    <Field.Root invalid style={{ inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Field.Label>Tempo</Field.Label>
      <Input defaultValue="999" inputMode="numeric" />
      <Field.Error match>Enter a tempo from 20 to 300.</Field.Error>
    </Field.Root>
  );
}
