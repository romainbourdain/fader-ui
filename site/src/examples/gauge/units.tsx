import { Gauge } from 'fader-ui';

export default function GaugeUnits() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <Gauge value={2.5} min={0} max={6} divisions={6} unit="bar" formatValue={(value) => value.toFixed(1)} label="Pressure" showValue />
      <Gauge value={-4} min={-20} max={40} divisions={6} unit="°C" label="Outside" showValue />
    </div>
  );
}
