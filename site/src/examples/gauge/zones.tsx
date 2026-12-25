import { Gauge } from 'fader-ui';

export default function GaugeZones() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <Gauge value={60} min={0} max={150} warning={90} danger={120} unit="°C" label="Normal" showValue />
      <Gauge value={95} min={0} max={150} warning={90} danger={120} unit="°C" label="High" showValue />
      <Gauge value={131} min={0} max={150} warning={90} danger={120} unit="°C" label="Too high" showValue />
    </div>
  );
}
