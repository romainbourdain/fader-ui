import { Led, LevelMeter } from 'fader-ui';

export default function LevelMeterDecorative() {
  return (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
      <LevelMeter variant="grille" size="compact" value={70} decorative />
      <Led lit tone="success" />
      <span>Ada is speaking</span>
    </div>
  );
}
