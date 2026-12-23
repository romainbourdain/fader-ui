import { Card } from 'fader-ui';

const tones = ['cream', 'ink', 'teal', 'coral', 'orange', 'lilac'] as const;

export default function CardModuleTones() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(9rem, 1fr))', gap: '1rem', inlineSize: '100%' }}>
      {tones.map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone}>
          <Card.Header>
            <Card.Title>{tone[0]?.toUpperCase() + tone.slice(1)}</Card.Title>
            <Card.Description>Muted text</Card.Description>
          </Card.Header>
          <Card.Footer>
            <strong>M-1</strong>
            <span>caption</span>
          </Card.Footer>
        </Card.Root>
      ))}
    </div>
  );
}
