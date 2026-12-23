import { LevelMeter } from 'fader-ui';

export default function LevelMeterUsage() {
  const level = -12;
  return (
    <LevelMeter
      value={level}
      min={-60}
      max={0}
      warning={-18}
      danger={-6}
      formatValue={(value) => `${Math.round(value)} dB`}
      label="Output"
      showValue
    />
  );
}
