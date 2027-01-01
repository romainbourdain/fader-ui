import { KeyBed, Keycap } from 'fader-ui';

// The key sizes its glyph: the icon needs a `viewBox` and no size of its own.
const Wave = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <path d="M2 12h3l2-6 4 12 3-9 2 3h6" />
  </svg>
);

const Spark = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" />
  </svg>
);

export default function KeycapWithIcon() {
  return (
    <KeyBed role="group" aria-label="Sources">
      <Keycap icon={<Wave />}>Drums</Keycap>
      <Keycap tone="orange" icon={<Spark />} defaultPressed>
        Synth
      </Keycap>
    </KeyBed>
  );
}
