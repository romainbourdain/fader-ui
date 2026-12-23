import { Kbd } from 'fader-ui';

export default function KbdCombination() {
  return (
    <span style={{ display: 'inline-flex', gap: '0.25rem', alignItems: 'baseline' }}>
      <Kbd>Ctrl</Kbd>
      <Kbd>Shift</Kbd>
      <Kbd>R</Kbd>
    </span>
  );
}
