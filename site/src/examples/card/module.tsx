import { Card, Keycap, Knob, Led } from 'fader-ui';

export default function CardModule() {
  return (
    <Card.Root variant="module" style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Card.Header>
        <Card.Title>Sequencer</Card.Title>
        <Card.Aside>
          <Led lit tone="success" label="Clock: running" />
        </Card.Aside>
      </Card.Header>
      <Card.Body style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <Keycap defaultPressed>Run</Keycap>
        <Keycap tone="orange">Rec</Keycap>
        <Knob.Root size="sm" defaultValue={50}>
          <Knob.Dial />
          <Knob.Label>Swing</Knob.Label>
        </Knob.Root>
      </Card.Body>
      <Card.Footer>
        <strong>SQ-8</strong>
        <span>8 steps</span>
      </Card.Footer>
    </Card.Root>
  );
}
