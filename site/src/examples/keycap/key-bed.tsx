import { Card, KeyBed, Keycap } from 'fader-ui';

export default function KeycapKeyBed() {
  return (
    <Card.Root>
      <Card.Header>
        <Card.Title id="transport-title">Transport</Card.Title>
      </Card.Header>
      <Card.Body>
        <KeyBed role="group" aria-labelledby="transport-title">
          <Keycap tone="ink">Play</Keycap>
          <Keycap tone="ink" defaultPressed>
            Loop
          </Keycap>
          <Keycap tone="orange">Record</Keycap>
        </KeyBed>
      </Card.Body>
    </Card.Root>
  );
}
