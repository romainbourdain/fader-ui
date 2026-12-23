import { Button, Tooltip } from 'fader-ui';

const tools = [
  { label: 'Cut', hint: 'Split the clip at the playhead' },
  { label: 'Glue', hint: 'Join the selected clips' },
  { label: 'Fade', hint: 'Add a fade at both ends' },
];

export default function TooltipProvider() {
  return (
    <Tooltip.Provider>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {tools.map((tool) => (
          <Tooltip.Root key={tool.label}>
            <Tooltip.Trigger render={<Button size="sm" />}>{tool.label}</Tooltip.Trigger>
            <Tooltip.Portal>
              <Tooltip.Positioner>
                <Tooltip.Popup>{tool.hint}</Tooltip.Popup>
              </Tooltip.Positioner>
            </Tooltip.Portal>
          </Tooltip.Root>
        ))}
      </div>
    </Tooltip.Provider>
  );
}
