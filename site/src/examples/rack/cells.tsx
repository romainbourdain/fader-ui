import { Card, Knob, Led, Rack } from 'fader-ui';

const pairs = [
  { title: 'Tone', knobs: ['Low', 'High'] },
  { title: 'Send', tone: 'ink', knobs: ['Delay', 'Reverb'] },
] as const;

export default function RackCells() {
  return (
    // 32rem: the large dial spans about three fifths of its module, each pair of small ones about three quarters.
    <Rack.Root ears={false} style={{ inlineSize: '32rem', maxInlineSize: '100%' }}>
      <Rack.Row>
        <Rack.Cell span={3}>
          <Card.Root variant="module" tone="orange">
            <Card.Header>
              <Card.Title>Drive</Card.Title>
              <Card.Aside>
                <Led lit label="Drive: on" />
              </Card.Aside>
            </Card.Header>
            <Card.Body style={{ display: 'grid', placeItems: 'center' }}>
              <Knob.Root size="lg" finish="dark" defaultValue={70} formatValue={(value) => `${value} %`}>
                <Knob.Dial />
                <Knob.Label>Amount</Knob.Label>
                <Knob.Value />
              </Knob.Root>
            </Card.Body>
          </Card.Root>
        </Rack.Cell>
        <Rack.Cell span={2}>
          {pairs.map((pair) => (
            <Card.Root key={pair.title} variant="module" {...('tone' in pair && { tone: pair.tone })}>
              <Card.Header>
                <Card.Title>{pair.title}</Card.Title>
              </Card.Header>
              <Card.Body style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                {pair.knobs.map((label, i) => (
                  <Knob.Root key={label} size="sm" defaultValue={35 + i * 30}>
                    <Knob.Dial />
                    <Knob.Label>{label}</Knob.Label>
                  </Knob.Root>
                ))}
              </Card.Body>
            </Card.Root>
          ))}
        </Rack.Cell>
      </Rack.Row>
    </Rack.Root>
  );
}
