import { TubeDigits } from 'fader-ui';

export default function TubeDigitsUsage() {
  // Your app formats the number; the display only shows the string, one tube per character.
  const visitors = 42;
  return <TubeDigits value={String(visitors).padStart(4, '0')} valueText={`${visitors} visitors`} label="Visitors" />;
}
