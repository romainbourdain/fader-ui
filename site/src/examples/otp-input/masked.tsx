import { Field, OtpInput } from 'fader-ui';

export default function OtpInputMasked() {
  return (
    <Field.Root>
      <Field.Label>PIN</Field.Label>
      <OtpInput.Root length={4} mask defaultValue="4829">
        <OtpInput.Input />
        <OtpInput.Input />
        <OtpInput.Input />
        <OtpInput.Input />
      </OtpInput.Root>
    </Field.Root>
  );
}
