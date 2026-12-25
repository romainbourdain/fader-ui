import { EmbossedLabel } from 'fader-ui';

export default function EmbossedLabelWrapped() {
  return (
    <div style={{ inlineSize: '9rem' }}>
      <EmbossedLabel tone="lilac">Room mics left and right</EmbossedLabel>
    </div>
  );
}
