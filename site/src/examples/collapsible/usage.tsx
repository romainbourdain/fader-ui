import { Collapsible } from 'fader-ui';

export default function CollapsibleUsage() {
  return (
    <Collapsible.Root onOpenChange={(open) => console.log(open)}>
      <Collapsible.Trigger>Advanced export options</Collapsible.Trigger>
      <Collapsible.Panel>Dither to 16 bits and normalise to −1 dBFS.</Collapsible.Panel>
    </Collapsible.Root>
  );
}
