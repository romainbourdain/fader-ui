import { Gauge } from 'fader-ui';

export default function GaugePeak() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <Gauge value={40} danger={85} peak={false} unit="dB" label="Below" />
      <Gauge value={96} danger={85} peak unit="dB" label="Clipping" />
    </div>
  );
}
