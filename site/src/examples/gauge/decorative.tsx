import { Gauge } from 'fader-ui';

export default function GaugeDecorative() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <Gauge size="sm" value={48} decorative />
      <span>Fuel 48%</span>
    </div>
  );
}
