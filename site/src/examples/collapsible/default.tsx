import { Collapsible } from 'fader-ui';

export default function CollapsibleDefault() {
  return (
    <Collapsible.Root style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Collapsible.Trigger>Advanced export options</Collapsible.Trigger>
      <Collapsible.Panel>
        <p style={{ margin: 0 }}>Dither to 16 bits, normalise to −1 dBFS and add two seconds of silence at the end.</p>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
