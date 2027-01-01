import { KeyBed, Keycap } from 'fader-ui';

const Wave = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <path d="M2 12h3l2-6 4 12 3-9 2 3h6" />
  </svg>
);

export default function KeycapSizes() {
  return (
    <>
      <KeyBed role="group" aria-label="Medium keys">
        <Keycap icon={<Wave />}>Drums</Keycap>
        <Keycap tone="orange" icon={<Wave />} defaultPressed>
          Synth
        </Keycap>
      </KeyBed>
      <KeyBed role="group" aria-label="Large keys">
        <Keycap size="lg" icon={<Wave />}>
          Drums
        </Keycap>
        <Keycap size="lg" tone="orange" icon={<Wave />} defaultPressed>
          Synth
        </Keycap>
      </KeyBed>
    </>
  );
}
