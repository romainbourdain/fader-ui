import { Card, Knob, Led, Rack } from 'fader-ui';

const channels = [
  { n: 1, lit: true },
  { n: 2, lit: true, tone: 'teal' },
  { n: 3, lit: false },
] as const;

export default function RackMixer() {
  return (
    <Rack.Root render={<section />} aria-label="Mixer" style={{ inlineSize: '100%' }}>
      <Rack.Row role="group" aria-label="Inputs">
        {channels.map((ch) => (
          <Card.Root key={ch.n} variant="module" {...('tone' in ch && { tone: ch.tone })}>
            <Card.Header>
              <Card.Title>Ch {ch.n}</Card.Title>
              <Card.Aside>
                <Led lit={ch.lit} tone="success" label={`Signal: ${ch.lit ? 'on' : 'off'}`} />
              </Card.Aside>
            </Card.Header>
            <Card.Body>
              <Knob.Root size="sm" defaultValue={40 + ch.n * 10}>
                <Knob.Dial />
                <Knob.Label>Gain</Knob.Label>
              </Knob.Root>
            </Card.Body>
          </Card.Root>
        ))}
      </Rack.Row>
    </Rack.Root>
  );
}
