import { Progress } from 'fader-ui';

export default function ProgressFormatted() {
  return (
    <Progress.Root value={3} max={8} formatValue={(value) => `${value} of 8 files`} style={{ inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Progress.Label>Uploading stems</Progress.Label>
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}
