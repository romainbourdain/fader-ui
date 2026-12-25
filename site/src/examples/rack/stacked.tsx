import { Card, Keycap, Rack } from 'fader-ui';

export default function RackStacked() {
  return (
    <Rack.Root style={{ inlineSize: '100%' }}>
      <Card.Root variant="module">
        <Card.Header>
          <Card.Title>Clock</Card.Title>
        </Card.Header>
        <Card.Body style={{ display: 'flex', gap: '0.75rem' }}>
          <Keycap defaultPressed>Run</Keycap>
          <Keycap>Tap</Keycap>
        </Card.Body>
      </Card.Root>
      <Card.Root variant="module" tone="coral">
        <Card.Header>
          <Card.Title>Delay</Card.Title>
          <Card.Description>Ping-pong, 3/16 note.</Card.Description>
        </Card.Header>
      </Card.Root>
      <Card.Root variant="module">
        <Card.Header>
          <Card.Title>Output</Card.Title>
          <Card.Description>Stereo, -6 dB headroom.</Card.Description>
        </Card.Header>
      </Card.Root>
    </Rack.Root>
  );
}
