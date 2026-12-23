import { Field, Textarea } from 'fader-ui';

export default function TextareaInField() {
  return (
    <Field.Root style={{ inlineSize: '22rem', maxInlineSize: '100%' }}>
      <Field.Label>Session notes</Field.Label>
      <Textarea defaultValue="Retake the second chorus. The bass is a little ahead of the click in bar 34." />
      <Field.Description>Shown to everyone who opens the session.</Field.Description>
    </Field.Root>
  );
}
