import { Card, Rack } from 'fader-ui';

export default function RackUsage() {
  return (
    <Rack.Root>
      <Card.Root variant="module">
        <Card.Header>
          <Card.Title>Clock</Card.Title>
        </Card.Header>
        <Card.Body>124 BPM.</Card.Body>
      </Card.Root>
      <Rack.Row>
        <Card.Root variant="module">
          <Card.Header>
            <Card.Title>Delay</Card.Title>
          </Card.Header>
        </Card.Root>
        <Card.Root variant="module" tone="teal">
          <Card.Header>
            <Card.Title>Reverb</Card.Title>
          </Card.Header>
        </Card.Root>
      </Rack.Row>
    </Rack.Root>
  );
}
