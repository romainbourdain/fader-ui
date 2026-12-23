import { Field, Textarea } from 'fader-ui';

export default function TextareaInvalid() {
  return (
    <Field.Root invalid style={{ inlineSize: '22rem', maxInlineSize: '100%' }}>
      <Field.Label>Release notes</Field.Label>
      <Textarea />
      <Field.Error match>Write a line or two before publishing.</Field.Error>
    </Field.Root>
  );
}
