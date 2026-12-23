import { Button } from 'fader-ui';

export default function ButtonUsage() {
  return (
    <Button variant="primary" size="md" onClick={() => console.log('published')}>
      Publish
    </Button>
  );
}
