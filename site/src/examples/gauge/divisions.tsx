import { Gauge } from 'fader-ui';

export default function GaugeDivisions() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <Gauge value={30} max={60} divisions={6} label="6 divisions" />
      <Gauge value={500} max={1200} divisions={12} label="12 divisions" />
    </div>
  );
}
