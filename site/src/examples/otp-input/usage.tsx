import { Field, OtpInput } from 'fader-ui';

export default function OtpInputUsage() {
  return (
    <Field.Root>
      <Field.Label>Verification code</Field.Label>
      <OtpInput.Root length={6} size="md" onValueComplete={(code) => console.log(code)}>
        <OtpInput.Input />
        <OtpInput.Input />
        <OtpInput.Input />
        <OtpInput.Input />
        <OtpInput.Input />
        <OtpInput.Input />
      </OtpInput.Root>
    </Field.Root>
  );
}
