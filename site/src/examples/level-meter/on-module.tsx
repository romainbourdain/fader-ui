import { Card, LevelMeter } from 'fader-ui';

export default function LevelMeterOnModule() {
  return (
    <Card.Root variant="module" tone="ink">
      <Card.Body>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-end' }}>
          <LevelMeter value={75} warning={66} danger={85} peak={90} label="Bus" />
          <LevelMeter variant="grille" value={50} label="Voice" />
        </div>
      </Card.Body>
    </Card.Root>
  );
}
