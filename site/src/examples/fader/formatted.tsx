import { Fader } from 'fader-ui';

export default function FaderFormatted() {
  return (
    <Fader.Root min={-60} max={6} defaultValue={-12} formatValue={(value) => `${value} dB`}>
      <Fader.Control>
        <Fader.Scale />
        <Fader.Track>
          <Fader.Indicator />
          <Fader.Thumb />
        </Fader.Track>
      </Fader.Control>
      <Fader.Label>Master</Fader.Label>
      <Fader.Value />
    </Fader.Root>
  );
}
