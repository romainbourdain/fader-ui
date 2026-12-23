import { Progress } from 'fader-ui';

const tones = ['teal', 'coral', 'orange', 'lilac'] as const;

export default function ProgressTones() {
  return (
    <div style={{ display: 'grid', gap: '1rem', inlineSize: '20rem', maxInlineSize: '100%' }}>
      {tones.map((tone, i) => (
        <Progress.Root key={tone} tone={tone} value={30 + i * 20}>
          <Progress.Label>{tone[0]?.toUpperCase() + tone.slice(1)}</Progress.Label>
          <Progress.Value />
          <Progress.Track>
            <Progress.Indicator />
          </Progress.Track>
        </Progress.Root>
      ))}
    </div>
  );
}
