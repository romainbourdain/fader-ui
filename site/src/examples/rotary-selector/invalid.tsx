import { Field, RotarySelector } from 'fader-ui';

export default function RotarySelectorInvalid() {
  return (
    <Field.Root invalid style={{ display: 'grid', gap: '0.5rem', justifyItems: 'center' }}>
      <Field.Label>Mode</Field.Label>
      <RotarySelector
        positions={[
          { value: 'mono', legend: 'Mono' },
          { value: 'poly', legend: 'Poly' },
          { value: 'chord', legend: 'Chord' },
        ]}
      />
      <Field.Error match>Pick how the voices play.</Field.Error>
    </Field.Root>
  );
}
