import { Collapsible } from 'fader-ui';

export default function CollapsibleDisabled() {
  return (
    <Collapsible.Root disabled style={{ inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Collapsible.Trigger>Plug-in latency (no plug-ins loaded)</Collapsible.Trigger>
      <Collapsible.Panel>
        <p style={{ margin: 0 }}>Each plug-in’s delay, in samples.</p>
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}
