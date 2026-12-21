import { Badge, Card } from 'fader-ui';

export default function CardWithAside() {
  return (
    <Card.Root style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Card.Header>
        <Card.Title>Export</Card.Title>
        <Card.Description>Stems and a stereo mix.</Card.Description>
        <Card.Aside>
          <Badge tone="success">Ready</Badge>
        </Card.Aside>
      </Card.Header>
      <Card.Body>
        <p style={{ margin: 0 }}>Twelve files, 48 kHz, 24-bit.</p>
      </Card.Body>
    </Card.Root>
  );
}
