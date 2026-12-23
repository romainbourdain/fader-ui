import { Card, Fader } from 'fader-ui';

export default function FaderOnModule() {
  return (
    <Card.Root variant="module" style={{ inlineSize: 'fit-content' }}>
      <Card.Header>
        <Card.Title>Mixer</Card.Title>
      </Card.Header>
      <Card.Body style={{ display: 'flex', gap: '1.5rem' }}>
        {['Kick', 'Bass'].map((name, i) => (
          <Fader.Root key={name} size="sm" defaultValue={70 - i * 20}>
            <Fader.Control>
              <Fader.Scale />
              <Fader.Track>
                <Fader.Indicator />
                <Fader.Thumb />
              </Fader.Track>
            </Fader.Control>
            <Fader.Label>{name}</Fader.Label>
            <Fader.Value />
          </Fader.Root>
        ))}
      </Card.Body>
      <Card.Footer>
        <strong>MX-2</strong>
        <span>2 channels</span>
      </Card.Footer>
    </Card.Root>
  );
}
