import { LedChase } from 'fader-ui';

export default function LedChaseCounts() {
  return (
    <>
      <LedChase count={3} lit />
      <LedChase count={12} lit />
      <LedChase count={4} shape="pill" lit />
    </>
  );
}
