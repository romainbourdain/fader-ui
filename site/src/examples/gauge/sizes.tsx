import { Gauge } from 'fader-ui';

export default function GaugeSizes() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <Gauge size="sm" value={72} warning={70} danger={90} label="Small" />
      <Gauge value={72} warning={70} danger={90} label="Medium" />
    </div>
  );
}
