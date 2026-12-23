import { Progress } from 'fader-ui';

export default function ProgressDefault() {
  return (
    <Progress.Root value={40} style={{ inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Progress.Label>Bouncing mix</Progress.Label>
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}
