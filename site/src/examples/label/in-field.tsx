import { Field, Input } from 'fader-ui';

export default function LabelInField() {
  return (
    <Field.Root disabled style={{ inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Field.Label>Track name</Field.Label>
      <Input defaultValue="Bass take 3" />
    </Field.Root>
  );
}
