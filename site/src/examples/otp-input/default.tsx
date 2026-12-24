import { Field, OtpInput } from 'fader-ui';

export default function OtpInputDefault() {
  return (
    <Field.Root>
      <Field.Label>Verification code</Field.Label>
      <OtpInput.Root length={6}>
        {Array.from({ length: 6 }, (_, index) => (
          <OtpInput.Input key={index} />
        ))}
      </OtpInput.Root>
      <Field.Description>Enter the six digits sent to your phone.</Field.Description>
    </Field.Root>
  );
}
