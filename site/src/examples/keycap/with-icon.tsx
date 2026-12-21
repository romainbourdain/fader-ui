import { Keycap } from 'fader-ui';

const Wave = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <path d="M2 12h3l2-6 4 12 3-9 2 3h6" />
  </svg>
);

export default function KeycapWithIcon() {
  return (
    <Keycap tone="cream" icon={<Wave />}>
      Drums
    </Keycap>
  );
}
