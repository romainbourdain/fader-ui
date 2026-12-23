import { Toggle } from 'fader-ui';

export default function ToggleUsage() {
  return (
    <Toggle defaultPressed onPressedChange={(pressed) => console.log(pressed)}>
      Metronome
    </Toggle>
  );
}
