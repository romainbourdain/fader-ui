import { Collapsible } from 'fader-ui';
import { useState } from 'react';

export default function CollapsibleControlled() {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ display: 'grid', gap: '0.75rem', inlineSize: '24rem', maxInlineSize: '100%' }}>
      <Collapsible.Root open={open} onOpenChange={setOpen}>
        <Collapsible.Trigger>Session notes</Collapsible.Trigger>
        <Collapsible.Panel>
          <p style={{ margin: 0 }}>Retake the second chorus. The bass is a little ahead of the click in bar 34.</p>
        </Collapsible.Panel>
      </Collapsible.Root>
      <span>The notes are {open ? 'shown' : 'hidden'}.</span>
    </div>
  );
}
