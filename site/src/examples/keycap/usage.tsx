import { KeyBed, Keycap } from 'fader-ui';

export default function KeycapUsage() {
  return (
    <KeyBed role="group" aria-label="Sources">
      <Keycap>Drums</Keycap>
      <Keycap tone="orange" defaultPressed onPressedChange={(pressed) => console.log(pressed)}>
        Synth
      </Keycap>
    </KeyBed>
  );
}
