import { Gauge } from 'fader-ui';

export default function GaugeDefault() {
  return <Gauge value={64} unit="%" label="Load" showValue />;
}
