import { Card, Skeleton } from 'fader-ui';

const tones = ['cream', 'ink', 'teal'] as const;

export default function SkeletonOnModule() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(9rem, 1fr))', gap: '1rem', inlineSize: '100%' }}>
      {tones.map((tone) => (
        <Card.Root key={tone} variant="module" tone={tone} aria-busy="true">
          <Card.Body>
            <Skeleton shape="circle" />
            <Skeleton />
            <Skeleton style={{ inlineSize: '60%' }} />
          </Card.Body>
        </Card.Root>
      ))}
    </div>
  );
}
