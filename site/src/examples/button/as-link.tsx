import { Button } from 'fader-ui';

export default function ButtonAsLink() {
  return (
    <Button render={<a href="#/components/kbd" />} nativeButton={false}>
      See the Kbd docs
    </Button>
  );
}
