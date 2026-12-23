import { Progress } from 'fader-ui';

export default function ProgressIndeterminate() {
  return (
    <Progress.Root value={null} style={{ inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Progress.Label>Scanning plug-ins</Progress.Label>
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}
