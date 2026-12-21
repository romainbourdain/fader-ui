import { Button, Card } from 'fader-ui';

export default function CardDefault() {
  return (
    <Card.Root style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Card.Header>
        <Card.Title>Session</Card.Title>
        <Card.Description>Saved 4 minutes ago.</Card.Description>
      </Card.Header>
      <Card.Body>
        <p style={{ margin: 0 }}>Eight tracks, 124 BPM. The last take is still being bounced to disk.</p>
      </Card.Body>
      <Card.Footer>
        <Button size="sm" variant="ghost">
          Discard
        </Button>
        <Button size="sm" variant="primary">
          Open
        </Button>
      </Card.Footer>
    </Card.Root>
  );
}
