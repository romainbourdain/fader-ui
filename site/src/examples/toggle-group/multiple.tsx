import { Toggle, ToggleGroup } from 'fader-ui';

export default function ToggleGroupMultiple() {
  return (
    <ToggleGroup aria-label="Track" multiple defaultValue={['solo', 'rec']}>
      <Toggle value="solo">Solo</Toggle>
      <Toggle value="mute">Mute</Toggle>
      <Toggle value="rec">Rec</Toggle>
    </ToggleGroup>
  );
}
