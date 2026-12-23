import { Progress } from 'fader-ui';

export default function ProgressUsage() {
  const uploaded = 3;
  return (
    <Progress.Root value={uploaded} max={8} formatValue={(value) => `${value} of 8 files`}>
      <Progress.Label>Uploading stems</Progress.Label>
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>
  );
}
