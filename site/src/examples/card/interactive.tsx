import { Badge, Button, Card } from 'fader-ui';

export default function CardInteractive() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))', gap: '1rem', inlineSize: '100%' }}>
      <Card.Root render={<article />}>
        <Card.Header>
          <Card.Title>
            <Card.Link href="#/components/card#interactive">Night drive</Card.Link>
          </Card.Title>
          <Card.Description>Eight tracks, 124 BPM.</Card.Description>
          <Card.Aside>
            <Badge>New</Badge>
          </Card.Aside>
        </Card.Header>
      </Card.Root>
      <Card.Root render={<article />}>
        <Card.Header>
          <Card.Title>
            <Card.Link href="#/components/card#interactive">Harbour</Card.Link>
          </Card.Title>
          <Card.Description>Four tracks, 92 BPM.</Card.Description>
        </Card.Header>
        <Card.Footer>
          <Button size="sm">Share</Button>
        </Card.Footer>
      </Card.Root>
    </div>
  );
}
