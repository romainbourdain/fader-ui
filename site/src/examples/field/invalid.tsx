import { Field, Input } from 'fader-ui';

export default function FieldInvalid() {
  return (
    <Field.Root invalid style={{ inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Field.Label>Tempo</Field.Label>
      <Input defaultValue="999" inputMode="numeric" />
      <Field.Description>Beats per minute.</Field.Description>
      <Field.Error match>Enter a tempo from 20 to 300.</Field.Error>
    </Field.Root>
  );
}
