import { Skeleton } from 'fader-ui';

export default function SkeletonShapes() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 8rem)', gap: '1.5rem', alignItems: 'center' }}>
      <Skeleton />
      <Skeleton shape="block" />
      <Skeleton shape="circle" />
    </div>
  );
}
