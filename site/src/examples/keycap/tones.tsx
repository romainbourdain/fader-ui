import { Keycap } from 'fader-ui';

export default function KeycapTones() {
  return (
    <>
      <Keycap tone="orange" defaultPressed>
        Synth
      </Keycap>
      <Keycap tone="cream">Drums</Keycap>
      <Keycap tone="lilac">Voice</Keycap>
      <Keycap tone="ink">Lights</Keycap>
    </>
  );
}
