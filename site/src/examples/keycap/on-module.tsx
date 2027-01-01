import { Card, Keycap } from 'fader-ui';

export default function KeycapOnModule() {
  return (
    <Card.Root variant="module">
      <Card.Header>
        <Card.Title>Clock</Card.Title>
      </Card.Header>
      <Card.Body style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        <Keycap defaultPressed>Run</Keycap>
        <Keycap tone="ink">Tap</Keycap>
      </Card.Body>
    </Card.Root>
  );
}
