import { LevelMeter } from 'fader-ui';

export default function LevelMeterGrille() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end', flexWrap: 'wrap' }}>
      <LevelMeter variant="grille" value={0} label="Silent" showValue />
      <LevelMeter variant="grille" value={30} label="Quiet" showValue />
      <LevelMeter variant="grille" value={65} label="Talking" showValue />
      <LevelMeter variant="grille" value={100} label="Loud" showValue />
    </div>
  );
}
