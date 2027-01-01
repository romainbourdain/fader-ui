import { Card } from 'fader-ui';

const tones = ['orange', 'lilac', 'teal', 'coral'] as const;

export default function CardFlatTones() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))', gap: '1rem', inlineSize: '100%' }}>
      {tones.map((tone) => (
        <Card.Root key={tone} variant="flat" tone={tone}>
          <Card.Header>
            <Card.Title>{tone[0]?.toUpperCase() + tone.slice(1)}</Card.Title>
            <Card.Description>Muted text, in a deep shade of the hue.</Card.Description>
          </Card.Header>
          <Card.Body>
            <p style={{ margin: 0 }}>Body text is near-black on every hue.</p>
          </Card.Body>
          <Card.Footer>caption</Card.Footer>
        </Card.Root>
      ))}
    </div>
  );
}
