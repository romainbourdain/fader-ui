import { Led } from 'fader-ui';

export default function LedInText() {
  return (
    <p style={{ margin: 0, maxInlineSize: '24rem' }}>
      Input 1 <Led tone="danger" lit /> armed, input 2 <Led /> idle, bus <Led lit /> on.
    </p>
  );
}
