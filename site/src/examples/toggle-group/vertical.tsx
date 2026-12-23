import { Toggle, ToggleGroup } from 'fader-ui';

export default function ToggleGroupVertical() {
  return (
    <ToggleGroup aria-label="Filter" orientation="vertical" defaultValue={['band']}>
      <Toggle value="low">Low cut</Toggle>
      <Toggle value="band">Band</Toggle>
      <Toggle value="high">High cut</Toggle>
    </ToggleGroup>
  );
}
