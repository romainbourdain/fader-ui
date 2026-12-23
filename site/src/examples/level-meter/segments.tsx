import { LevelMeter } from 'fader-ui';

export default function LevelMeterSegments() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <LevelMeter segments={6} value={60} label="6" />
      <LevelMeter segments={12} value={60} label="12" />
      <LevelMeter segments={24} value={60} warning={66} danger={85} label="24" />
    </div>
  );
}
