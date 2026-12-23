import { Fader } from 'fader-ui';

export default function FaderWithoutLabel() {
  return (
    <Fader.Root size="sm" defaultValue={45}>
      <Fader.Control>
        <Fader.Track>
          <Fader.Indicator />
          <Fader.Thumb aria-label="Cue send" />
        </Fader.Track>
      </Fader.Control>
    </Fader.Root>
  );
}
