import { Card, Rack } from 'fader-ui';

const tones = ['cream', 'ink', 'teal', 'coral', 'orange', 'lilac'] as const;

export default function RackModuleTones() {
  return (
    <Rack.Root style={{ inlineSize: '100%' }}>
      <Rack.Row>
        {tones.map((tone) => (
          <Card.Root key={tone} variant="module" tone={tone}>
            <Card.Header>
              <Card.Title>{tone[0]?.toUpperCase() + tone.slice(1)}</Card.Title>
            </Card.Header>
          </Card.Root>
        ))}
      </Rack.Row>
    </Rack.Root>
  );
}
