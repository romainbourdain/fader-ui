import { Led } from 'fader-ui';

const tones = ['on', 'success', 'warning', 'danger'] as const;

export default function LedTones() {
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'center' }}>
      <div style={{ display: 'flex', gap: '1rem' }}>
        {tones.map((tone) => (
          <Led key={tone} tone={tone} lit />
        ))}
      </div>
      <div style={{ display: 'flex', gap: '1rem' }}>
        {tones.map((tone) => (
          <Led key={tone} tone={tone} />
        ))}
      </div>
    </div>
  );
}
