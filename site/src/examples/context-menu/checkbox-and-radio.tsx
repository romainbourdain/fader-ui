import { useState } from 'react';
import { ContextMenu } from 'fader-ui';

const lane = {
  display: 'grid',
  placeItems: 'center',
  inlineSize: '20rem',
  blockSize: '6rem',
  borderRadius: 'var(--fader-radius-panel)',
  background: 'var(--fader-color-glass-inset)',
  color: 'var(--fader-color-text-muted)',
};

export default function ContextMenuCheckboxAndRadio() {
  const [automation, setAutomation] = useState(true);
  const [height, setHeight] = useState('medium');
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger tabIndex={0} role="group" aria-label="Bass lane" style={lane}>
        Bass lane
      </ContextMenu.Trigger>
      <ContextMenu.Popup>
        <ContextMenu.CheckboxItem checked={automation} onCheckedChange={setAutomation}>
          Show automation
        </ContextMenu.CheckboxItem>
        <ContextMenu.Separator />
        <ContextMenu.RadioGroup value={height} onValueChange={(value) => setHeight(String(value))}>
          <ContextMenu.GroupLabel>Height</ContextMenu.GroupLabel>
          <ContextMenu.RadioItem value="small">Small</ContextMenu.RadioItem>
          <ContextMenu.RadioItem value="medium">Medium</ContextMenu.RadioItem>
          <ContextMenu.RadioItem value="large">Large</ContextMenu.RadioItem>
        </ContextMenu.RadioGroup>
      </ContextMenu.Popup>
    </ContextMenu.Root>
  );
}
