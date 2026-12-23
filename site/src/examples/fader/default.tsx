import { Fader } from 'fader-ui';

export default function FaderDefault() {
  return (
    <Fader.Root defaultValue={70}>
      <Fader.Control>
        <Fader.Scale />
        <Fader.Track>
          <Fader.Indicator />
          <Fader.Thumb />
        </Fader.Track>
      </Fader.Control>
      <Fader.Label>Ch 1</Fader.Label>
      <Fader.Value />
    </Fader.Root>
  );
}
