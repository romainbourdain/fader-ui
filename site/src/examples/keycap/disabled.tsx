import { Keycap } from 'fader-ui';

export default function KeycapDisabled() {
  return (
    <>
      <Keycap disabled>Drums</Keycap>
      <Keycap disabled defaultPressed tone="orange">
        Synth
      </Keycap>
    </>
  );
}
