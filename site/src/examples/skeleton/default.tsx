import { Skeleton } from 'fader-ui';

export default function SkeletonDefault() {
  return (
    <div aria-busy="true" style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.75rem', alignItems: 'center', inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Skeleton shape="circle" />
      <div>
        <Skeleton style={{ inlineSize: '60%' }} />
        <Skeleton style={{ inlineSize: '40%' }} />
      </div>
    </div>
  );
}
