import { Kbd } from 'fader-ui';

export default function KbdInText() {
  return (
    <p style={{ margin: 0, maxInlineSize: '28rem', lineHeight: 1.6 }}>
      Press <Kbd>Space</Kbd> to start or stop playback, and <Kbd>R</Kbd> to arm the selected track for recording.
    </p>
  );
}
