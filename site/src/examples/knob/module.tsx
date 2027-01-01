import { Card, Knob, Led } from 'fader-ui';

export default function KnobModule() {
  return (
    // A module sized to its knob: the large dial, with its scale, spans about three fifths of the body.
    <Card.Root variant="module" tone="orange" style={{ inlineSize: '18rem' }}>
      <Card.Header>
        <Card.Title>Drive</Card.Title>
        <Card.Aside>
          <Led lit label="Drive: on" />
        </Card.Aside>
      </Card.Header>
      <Card.Body style={{ display: 'grid', justifyItems: 'center' }}>
        <Knob.Root size="lg" finish="dark" defaultValue={70} formatValue={(value) => `${value} %`}>
          <Knob.Dial />
          <Knob.Label>Amount</Knob.Label>
          <Knob.Value />
        </Knob.Root>
      </Card.Body>
    </Card.Root>
  );
}
