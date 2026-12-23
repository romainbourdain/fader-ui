import { Button } from 'fader-ui';

export default function ButtonDisabled() {
  return (
    <>
      <Button variant="primary" disabled>
        Publish
      </Button>
      <Button disabled>Save draft</Button>
    </>
  );
}
