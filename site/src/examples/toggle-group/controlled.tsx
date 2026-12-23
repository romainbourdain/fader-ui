import { Toggle, ToggleGroup } from 'fader-ui';
import { useState } from 'react';

export default function ToggleGroupControlled() {
  const [view, setView] = useState(['wave']);
  return (
    <div style={{ display: 'grid', gap: '0.75rem', justifyItems: 'start' }}>
      <ToggleGroup aria-label="View" value={view} onValueChange={setView}>
        <Toggle value="bars">Bars</Toggle>
        <Toggle value="wave">Wave</Toggle>
      </ToggleGroup>
      <span>Showing: {view[0] ?? 'nothing'}</span>
    </div>
  );
}
