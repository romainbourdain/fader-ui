import { Card, Rack } from 'fader-ui';

export default function RackNarrow() {
  return (
    <div style={{ inlineSize: '18rem', maxInlineSize: '100%' }}>
      <Rack.Root>
        <Rack.Row>
          <Card.Root variant="module">
            <Card.Header>
              <Card.Title>Clock</Card.Title>
              <Card.Description>124 BPM.</Card.Description>
            </Card.Header>
          </Card.Root>
          <Card.Root variant="module" tone="teal">
            <Card.Header>
              <Card.Title>Delay</Card.Title>
              <Card.Description>3/16 note.</Card.Description>
            </Card.Header>
          </Card.Root>
        </Rack.Row>
      </Rack.Root>
    </div>
  );
}
