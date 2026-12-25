import { Gauge } from 'fader-ui';

export default function GaugeUsage() {
  const temperature = 92;
  return <Gauge value={temperature} min={0} max={150} warning={90} danger={120} unit="°C" label="Coolant" showValue />;
}
