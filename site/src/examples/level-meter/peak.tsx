import { LevelMeter } from 'fader-ui';

export default function LevelMeterPeak() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <LevelMeter value={40} peak={70} label="Left" />
      <LevelMeter value={40} peak={92} warning={66} danger={85} label="Right" />
    </div>
  );
}
