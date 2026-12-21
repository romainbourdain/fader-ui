import { Button, Card } from 'fader-ui';

export default function CardUsage() {
  return (
    <Card.Root>
      <Card.Header>
        <Card.Title>Session</Card.Title>
        <Card.Description>Saved 4 minutes ago.</Card.Description>
      </Card.Header>
      <Card.Body>Eight tracks, 124 BPM.</Card.Body>
      <Card.Footer>
        <Button size="sm" variant="primary">
          Open
        </Button>
      </Card.Footer>
    </Card.Root>
  );
}
