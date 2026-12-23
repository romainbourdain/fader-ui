import { FlipClock } from 'fader-ui';

export default function FlipClockUsage() {
  // Your app reads the time and formats it; the display only shows the string.
  const now = new Date(2026, 11, 18, 7, 59);
  const value = [now.getHours(), now.getMinutes()].map((n) => String(n).padStart(2, '0')).join(':');
  return <FlipClock value={value} label="Local time" />;
}
