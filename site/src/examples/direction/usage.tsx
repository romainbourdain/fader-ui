import { DirectionProvider } from 'fader-ui';

export default function DirectionUsage() {
  return (
    <DirectionProvider direction="rtl">
      <p>Everything in here reads right to left</p>
    </DirectionProvider>
  );
}
