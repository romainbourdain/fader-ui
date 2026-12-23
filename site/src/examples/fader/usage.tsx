import { Fader } from 'fader-ui';

export default function FaderUsage() {
  return (
    <Fader.Root defaultValue={70} onValueChange={(value) => console.log(value)}>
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
