import { KeyBed, Keycap } from 'fader-ui';

export default function KeycapTones() {
  return (
    <KeyBed columns={3} role="group" aria-label="Sources">
      <Keycap tone="cream">Drums</Keycap>
      <Keycap tone="ink">Lights</Keycap>
      <Keycap tone="teal" defaultPressed>
        Voice
      </Keycap>
      <Keycap tone="coral">Loop</Keycap>
      <Keycap tone="orange" defaultPressed>
        Synth
      </Keycap>
      <Keycap tone="lilac">Pads</Keycap>
    </KeyBed>
  );
}
