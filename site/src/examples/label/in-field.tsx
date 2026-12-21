import { Field } from '@base-ui/react/field';
import { Input, Label } from 'fader-ui';

export default function LabelInField() {
  return (
    <Field.Root disabled style={{ display: 'grid', gap: '0.5rem', inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Field.Label render={<Label />}>Track name</Field.Label>
      <Input defaultValue="Bass take 3" />
    </Field.Root>
  );
}
