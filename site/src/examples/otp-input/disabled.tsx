import { Field, OtpInput } from 'fader-ui';

export default function OtpInputDisabled() {
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      <Field.Root disabled>
        <Field.Label>Disabled code</Field.Label>
        <OtpInput.Root length={4} defaultValue="4829">
          <OtpInput.Input />
          <OtpInput.Input />
          <OtpInput.Input />
          <OtpInput.Input />
        </OtpInput.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>Read-only code</Field.Label>
        <OtpInput.Root length={4} defaultValue="4829" readOnly>
          <OtpInput.Input />
          <OtpInput.Input />
          <OtpInput.Input />
          <OtpInput.Input />
        </OtpInput.Root>
      </Field.Root>
    </div>
  );
}
