import { Skeleton } from 'fader-ui';

export default function SkeletonUsage() {
  return (
    <section aria-busy="true">
      <Skeleton shape="block" />
      <Skeleton />
      <Skeleton style={{ inlineSize: '60%' }} />
    </section>
  );
}
