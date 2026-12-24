import { Field, OtpInput } from 'fader-ui';

export default function OtpInputSeparator() {
  return (
    <Field.Root>
      <Field.Label>Pairing code</Field.Label>
      <OtpInput.Root length={6} validationType="alphanumeric" normalizeValue={(value) => value.toUpperCase()}>
        <OtpInput.Input />
        <OtpInput.Input />
        <OtpInput.Input />
        <OtpInput.Separator />
        <OtpInput.Input />
        <OtpInput.Input />
        <OtpInput.Input />
      </OtpInput.Root>
    </Field.Root>
  );
}
