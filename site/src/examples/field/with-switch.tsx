import { Field, Switch } from 'fader-ui';

export default function FieldWithSwitch() {
  return (
    <Field.Root style={{ display: 'grid', gridTemplateColumns: '1fr auto', columnGap: '1rem', alignItems: 'center', inlineSize: '22rem', maxInlineSize: '100%' }}>
      <Field.Label>Auto-save</Field.Label>
      <Switch defaultChecked />
      <Field.Description style={{ gridColumn: 1 }}>Saves the session every minute.</Field.Description>
    </Field.Root>
  );
}
