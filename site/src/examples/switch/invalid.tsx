import { Field, Switch } from 'fader-ui';

export default function SwitchInvalid() {
  return (
    <Field.Root invalid>
      <Field.Label style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
        <Switch />
        Share usage data
      </Field.Label>
      <Field.Error match>Turn this on to join the beta.</Field.Error>
    </Field.Root>
  );
}
