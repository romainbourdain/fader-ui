import { Field, OtpInput } from 'fader-ui';

export default function OtpInputInvalid() {
  return (
    <Field.Root invalid>
      <Field.Label>Verification code</Field.Label>
      <OtpInput.Root length={6} defaultValue="482913">
        {Array.from({ length: 6 }, (_, index) => (
          <OtpInput.Input key={index} />
        ))}
      </OtpInput.Root>
      <Field.Error match>This code has expired. Ask for a new one.</Field.Error>
    </Field.Root>
  );
}
