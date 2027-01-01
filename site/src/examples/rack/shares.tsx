import { Card, Rack } from 'fader-ui';

export default function RackShares() {
  return (
    <Rack.Root style={{ inlineSize: '100%' }}>
      <Rack.Row>
        <Rack.Cell span={2}>
          <Card.Root variant="module">
            <Card.Header>
              <Card.Title>Two shares</Card.Title>
            </Card.Header>
          </Card.Root>
        </Rack.Cell>
        <Rack.Cell>
          <Card.Root variant="module" tone="lilac">
            <Card.Header>
              <Card.Title>One share</Card.Title>
            </Card.Header>
          </Card.Root>
        </Rack.Cell>
      </Rack.Row>
    </Rack.Root>
  );
}
