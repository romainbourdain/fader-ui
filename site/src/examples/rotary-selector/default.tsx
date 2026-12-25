import { RotarySelector } from 'fader-ui';

const positions = [
  { value: 'off', legend: 'Off' },
  { value: 'low', legend: 'Low' },
  { value: 'mid', legend: 'Mid' },
  { value: 'high', legend: 'High' },
];

export default function RotarySelectorDefault() {
  return <RotarySelector label="Level" positions={positions} defaultValue="mid" />;
}
