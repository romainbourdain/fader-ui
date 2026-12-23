import { Field, Select } from 'fader-ui';

const rates = [
  { value: '44100', label: '44.1 kHz' },
  { value: '48000', label: '48 kHz' },
  { value: '96000', label: '96 kHz' },
];

export default function SelectInField() {
  return (
    <Field.Root style={{ inlineSize: '16rem' }}>
      <Select.Root items={rates} defaultValue="48000" name="rate">
        <Select.Label>Sample rate</Select.Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Icon />
        </Select.Trigger>
        <Select.Popup>
          {rates.map((rate) => (
            <Select.Item key={rate.value} value={rate.value}>
              {rate.label}
            </Select.Item>
          ))}
        </Select.Popup>
      </Select.Root>
      <Field.Description>Applies to new recordings.</Field.Description>
    </Field.Root>
  );
}
