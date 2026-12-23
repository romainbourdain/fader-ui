import { Select } from 'fader-ui';

const rates = [
  { value: '44100', label: '44.1 kHz' },
  { value: '48000', label: '48 kHz' },
];
const sizes = ['sm', 'md', 'lg'] as const;

export default function SelectSizes() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', inlineSize: '16rem' }}>
      {sizes.map((size) => (
        <Select.Root key={size} items={rates} defaultValue="48000">
          <Select.Trigger size={size} aria-label={`Sample rate, ${size}`}>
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
      ))}
    </div>
  );
}
