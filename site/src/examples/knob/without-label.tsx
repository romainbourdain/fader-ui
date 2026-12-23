import { Knob } from 'fader-ui';

export default function KnobWithoutLabel() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      {['Low', 'Mid', 'High'].map((band, i) => (
        <Knob.Root key={band} size="sm" defaultValue={40 + i * 10}>
          <Knob.Dial aria-label={`${band} EQ`} />
        </Knob.Root>
      ))}
    </div>
  );
}
