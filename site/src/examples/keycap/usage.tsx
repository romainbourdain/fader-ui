import { Keycap } from 'fader-ui';

export default function KeycapUsage() {
  return (
    <Keycap tone="orange" defaultPressed onPressedChange={(pressed) => console.log(pressed)}>
      Synth
    </Keycap>
  );
}
