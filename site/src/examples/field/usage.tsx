import { Field, Input } from 'fader-ui';

export default function FieldUsage() {
  return (
    <Field.Root>
      <Field.Label>Track name</Field.Label>
      <Input defaultValue="Bass take 3" />
      <Field.Description>Shown on the channel strip.</Field.Description>
      <Field.Error />
    </Field.Root>
  );
}
