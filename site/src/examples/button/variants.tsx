import { Button } from 'fader-ui';

export default function ButtonVariants() {
  return (
    <>
      <Button variant="primary">Publish</Button>
      <Button variant="secondary">Save draft</Button>
      <Button variant="ghost">Cancel</Button>
      <Button variant="destructive">Delete track</Button>
    </>
  );
}
