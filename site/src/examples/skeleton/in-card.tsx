import { Card, Skeleton, Spinner } from 'fader-ui';

export default function SkeletonInCard() {
  return (
    <Card.Root aria-busy="true" style={{ inlineSize: '20rem', maxInlineSize: '100%' }}>
      <Card.Header>
        <Card.Title>Session</Card.Title>
        <Card.Aside>
          <Spinner label="Loading the session" />
        </Card.Aside>
      </Card.Header>
      <Card.Body>
        <Skeleton shape="block" />
        <Skeleton />
        <Skeleton style={{ inlineSize: '70%' }} />
      </Card.Body>
    </Card.Root>
  );
}
