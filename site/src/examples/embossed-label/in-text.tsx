import { EmbossedLabel } from 'fader-ui';

export default function EmbossedLabelInText() {
  return (
    <p style={{ margin: 0, maxInlineSize: '24rem' }}>
      Patch the microphone into the input marked <EmbossedLabel>Vocals</EmbossedLabel> and route it to <EmbossedLabel tone="teal">Bus A</EmbossedLabel> before the take.
    </p>
  );
}
