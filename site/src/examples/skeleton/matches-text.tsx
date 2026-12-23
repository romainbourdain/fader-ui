import { Skeleton } from 'fader-ui';

export default function SkeletonMatchesText() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', inlineSize: '28rem', maxInlineSize: '100%' }}>
      <div aria-busy="true">
        <Skeleton />
        <Skeleton />
        <Skeleton style={{ inlineSize: '50%' }} />
      </div>
      <p style={{ margin: 0 }}>Eight tracks, 124 BPM. The last take is still being bounced.</p>
    </div>
  );
}
