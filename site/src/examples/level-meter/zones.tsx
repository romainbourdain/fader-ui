import { LevelMeter } from 'fader-ui';

export default function LevelMeterZones() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <LevelMeter value={45} warning={66} danger={85} label="Vocal" showValue />
      <LevelMeter value={75} warning={66} danger={85} label="Drums" showValue />
      <LevelMeter value={97} warning={66} danger={85} label="Bass" showValue />
    </div>
  );
}
