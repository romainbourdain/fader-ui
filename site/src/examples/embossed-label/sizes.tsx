import { EmbossedLabel } from 'fader-ui';

export default function EmbossedLabelSizes() {
  return (
    <>
      <span style={{ fontSize: 'var(--fader-font-size-caption)' }}>
        <EmbossedLabel>Bus A</EmbossedLabel>
      </span>
      <EmbossedLabel>Bus A</EmbossedLabel>
      <span style={{ fontSize: 'var(--fader-font-size-legend)' }}>
        <EmbossedLabel>Bus A</EmbossedLabel>
      </span>
    </>
  );
}
