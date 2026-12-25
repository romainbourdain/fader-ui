import { Card, Pad } from 'fader-ui';

export default function PadOnModule() {
  return (
    <Card.Root variant="module" tone="ink">
      <Card.Header>
        <Card.Title>Drums</Card.Title>
      </Card.Header>
      <Card.Body style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <Pad>Kick</Pad>
        <Pad tone="orange">Snare</Pad>
        <Pad tone="lilac">Clap</Pad>
        <Pad mode="latching" defaultPressed>
          Mute
        </Pad>
      </Card.Body>
    </Card.Root>
  );
}
