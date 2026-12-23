import { NativeSelect } from 'fader-ui';

const sizes = ['sm', 'md', 'lg'] as const;

export default function NativeSelectSizes() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', inlineSize: '16rem' }}>
      {sizes.map((size) => (
        <NativeSelect key={size} size={size} aria-label={`Sample rate, ${size}`} defaultValue="48000">
          <option value="44100">44.1 kHz</option>
          <option value="48000">48 kHz</option>
        </NativeSelect>
      ))}
    </div>
  );
}
