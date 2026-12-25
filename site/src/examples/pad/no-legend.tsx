import { Pad } from 'fader-ui';

export default function PadNoLegend() {
  return (
    <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
      {/* Without a legend, the name says what the pad plays, not its position. */}
      <Pad aria-label="Kick" />
      <Pad aria-label="Snare" tone="orange" />
      <Pad aria-label="Clap" tone="lilac" />
    </div>
  );
}
