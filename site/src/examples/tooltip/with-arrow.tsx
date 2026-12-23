import { Button, Tooltip } from 'fader-ui';

export default function TooltipWithArrow() {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={<Button />}>Freeze track</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner side="bottom">
          <Tooltip.Popup>
            <Tooltip.Arrow />
            Renders the track to audio and turns its plug-ins off to save processing power.
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
