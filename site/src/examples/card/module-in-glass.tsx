import { Card, Keycap, Led } from 'fader-ui';

export default function CardModuleInGlass() {
  return (
    <Card.Root style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Card.Header>
        <Card.Title>Live set</Card.Title>
        <Card.Description>Arm a track to record.</Card.Description>
      </Card.Header>
      <Card.Body>
        <Card.Root variant="module" tone="ink">
          <Card.Header>
            <Card.Title render={<h4 />}>Transport</Card.Title>
            <Card.Aside>
              <Led lit tone="danger" label="Recording: on" />
            </Card.Aside>
          </Card.Header>
          <Card.Body>
            <Keycap tone="orange" defaultPressed>
              Rec
            </Keycap>
          </Card.Body>
        </Card.Root>
      </Card.Body>
    </Card.Root>
  );
}
