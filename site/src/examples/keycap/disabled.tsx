import { KeyBed, Keycap } from 'fader-ui';

export default function KeycapDisabled() {
  return (
    <KeyBed role="group" aria-label="Sources">
      <Keycap disabled>Drums</Keycap>
      <Keycap disabled defaultPressed tone="orange">
        Synth
      </Keycap>
    </KeyBed>
  );
}
