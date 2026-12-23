import { Select } from 'fader-ui';

const rates = [
  { value: '44100', label: '44.1 kHz' },
  { value: '48000', label: '48 kHz' },
];

export default function SelectUsage() {
  return (
    <Select.Root items={rates} defaultValue="48000" onValueChange={(value) => console.log(value)}>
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
  );
}
