import { DotMatrix } from 'fader-ui';

export default function DotMatrixWithRealText() {
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
      <DotMatrix text="21°C" align="center" decorative />
      <span>Room temperature: 21 °C</span>
    </div>
  );
}
