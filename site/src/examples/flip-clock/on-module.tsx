import { Card, FlipClock, Led } from 'fader-ui';

export default function FlipClockOnModule() {
  return (
    <Card.Root variant="module" tone="teal" style={{ inlineSize: '16rem' }}>
      <Card.Header>
        <Card.Title id="alarm-clock-title">Alarm</Card.Title>
        <Card.Aside>
          <Led lit tone="success" label="Alarm: on" />
        </Card.Aside>
      </Card.Header>
      <Card.Body>
        <FlipClock value="06:30" aria-labelledby="alarm-clock-title" style={{ fontSize: '2rem' }} />
      </Card.Body>
      <Card.Footer>
        <Card.Description>Weekdays</Card.Description>
      </Card.Footer>
    </Card.Root>
  );
}
