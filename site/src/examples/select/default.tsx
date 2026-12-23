import { Select } from 'fader-ui';

const rates = [
  { value: '44100', label: '44.1 kHz' },
  { value: '48000', label: '48 kHz' },
  { value: '96000', label: '96 kHz' },
  { value: '192000', label: '192 kHz' },
];

export default function SelectDefault() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', inlineSize: '16rem' }}>
      <Select.Root items={rates}>
        <Select.Label>Sample rate</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose a rate" />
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
    </div>
  );
}
