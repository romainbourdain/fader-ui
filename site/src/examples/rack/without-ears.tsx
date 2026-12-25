import { Card, Rack } from 'fader-ui';

export default function RackWithoutEars() {
  return (
    <Rack.Root ears={false} style={{ inlineSize: '100%' }}>
      <Rack.Row>
        <Card.Root variant="module">
          <Card.Header>
            <Card.Title>Clock</Card.Title>
            <Card.Description>124 BPM.</Card.Description>
          </Card.Header>
        </Card.Root>
        <Card.Root variant="module" tone="orange">
          <Card.Header>
            <Card.Title>Record</Card.Title>
            <Card.Description>Armed.</Card.Description>
          </Card.Header>
        </Card.Root>
      </Rack.Row>
    </Rack.Root>
  );
}
