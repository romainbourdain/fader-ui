import { EmbossedLabel, Input } from 'fader-ui';

export default function EmbossedLabelAsLabel() {
  return (
    <div style={{ display: 'grid', gap: '0.5rem', justifyItems: 'start', inlineSize: '16rem' }}>
      {/* A `label` names the field it points to with the label's own text. */}
      <EmbossedLabel render={<label htmlFor="channel-name" />} tone="coral">
        Channel name
      </EmbossedLabel>
      <Input id="channel-name" size="md" placeholder="Untitled" />
    </div>
  );
}
