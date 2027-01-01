import { Card } from 'fader-ui';

export default function CardFlat() {
  return (
    <Card.Root variant="flat" render={<article />} style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Card.Header>
        <Card.Title>
          <Card.Link href="#/components/card#flat">Made to be played</Card.Link>
        </Card.Title>
        <Card.Description>Every control on the device works, and the screen shows what the last one did.</Card.Description>
      </Card.Header>
      <Card.Footer>01 / 04</Card.Footer>
    </Card.Root>
  );
}
