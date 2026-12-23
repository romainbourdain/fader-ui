import { LevelMeter } from 'fader-ui';

export default function LevelMeterHorizontal() {
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <LevelMeter orientation="horizontal" value={60} label="Signal" showValue />
      <LevelMeter orientation="horizontal" segments={20} value={90} warning={66} danger={85} label="CPU load" showValue />
    </div>
  );
}
