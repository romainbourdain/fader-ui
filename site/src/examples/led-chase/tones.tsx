import { LedChase } from 'fader-ui';

const tones = ['on', 'success', 'warning', 'danger'] as const;

export default function LedChaseTones() {
  return (
    <>
      {tones.map((tone) => (
        <LedChase key={tone} tone={tone} lit />
      ))}
      <LedChase />
    </>
  );
}
