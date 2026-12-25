import { Card, EmbossedLabel } from 'fader-ui';

export default function EmbossedLabelOnModule() {
  return (
    <Card.Root variant="module" tone="ink" style={{ inlineSize: '16rem' }}>
      <Card.Header>
        {/* As the module's title: the heading is named by the label's text. */}
        <EmbossedLabel render={<h3 style={{ margin: 0 }} />}>Drum bus</EmbossedLabel>
      </Card.Header>
      <Card.Body>
        <p style={{ margin: 0 }}>Kick, snare and overheads.</p>
      </Card.Body>
      <Card.Footer style={{ fontSize: 'var(--fader-font-size-caption)' }}>
        <EmbossedLabel tone="orange">Spare</EmbossedLabel>
      </Card.Footer>
    </Card.Root>
  );
}
