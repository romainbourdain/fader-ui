import { KeyBed, Keycap } from 'fader-ui';

export default function KeycapKeyBedColumns() {
  return (
    <KeyBed columns={2} role="group" aria-label="Output">
      <Keycap>Mono</Keycap>
      <Keycap defaultPressed>Stereo</Keycap>
      <Keycap>Wide</Keycap>
      <Keycap disabled>Off</Keycap>
    </KeyBed>
  );
}
