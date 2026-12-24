import { Field, OtpInput, type OtpInputSize } from 'fader-ui';

const sizes: OtpInputSize[] = ['sm', 'md', 'lg'];

export default function OtpInputSizes() {
  return (
    <div style={{ display: 'grid', gap: '1rem' }}>
      {sizes.map((size) => (
        <Field.Root key={size}>
          <Field.Label>{`Code (${size})`}</Field.Label>
          <OtpInput.Root length={4} size={size} defaultValue="4829">
            <OtpInput.Input />
            <OtpInput.Input />
            <OtpInput.Input />
            <OtpInput.Input />
          </OtpInput.Root>
        </Field.Root>
      ))}
    </div>
  );
}
