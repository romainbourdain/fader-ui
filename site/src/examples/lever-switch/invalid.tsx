import { Field, LeverSwitch } from 'fader-ui';

export default function LeverSwitchInvalid() {
  return (
    <Field.Root invalid>
      <Field.Label style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <LeverSwitch />
        Arm recording
      </Field.Label>
      <Field.Error match>Arm recording to start the take.</Field.Error>
    </Field.Root>
  );
}
