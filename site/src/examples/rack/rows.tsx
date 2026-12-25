import { Card, Rack } from 'fader-ui';

export default function RackRows() {
  return (
    <Rack.Root style={{ inlineSize: '100%' }}>
      <Rack.Row>
        <Card.Root variant="module">
          <Card.Header>
            <Card.Title>Oscillator</Card.Title>
          </Card.Header>
          <Card.Body>Saw and square, mixed. The longest text in this row makes it tall.</Card.Body>
          <Card.Footer>
            <strong>VCO</strong>
          </Card.Footer>
        </Card.Root>
        <Card.Root variant="module" tone="lilac">
          <Card.Header>
            <Card.Title>Filter</Card.Title>
          </Card.Header>
          <Card.Body>Low-pass.</Card.Body>
          <Card.Footer>
            <strong>VCF</strong>
          </Card.Footer>
        </Card.Root>
        <Card.Root variant="module">
          <Card.Header>
            <Card.Title>Envelope</Card.Title>
          </Card.Header>
          <Card.Body>Fast attack.</Card.Body>
          <Card.Footer>
            <strong>ENV</strong>
          </Card.Footer>
        </Card.Root>
      </Rack.Row>
      <Card.Root variant="module">
        <Card.Header>
          <Card.Title>Output</Card.Title>
        </Card.Header>
      </Card.Root>
    </Rack.Root>
  );
}
