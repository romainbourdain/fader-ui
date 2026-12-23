import { Toggle } from 'fader-ui';

export default function ToggleSizes() {
  return (
    <>
      <Toggle size="sm" defaultPressed>
        Small
      </Toggle>
      <Toggle size="md" defaultPressed>
        Medium
      </Toggle>
      <Toggle size="lg" defaultPressed>
        Large
      </Toggle>
    </>
  );
}
