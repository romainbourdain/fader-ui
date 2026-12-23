import { Toggle, ToggleGroup } from 'fader-ui';

export default function ToggleGroupDefault() {
  return (
    <ToggleGroup aria-label="Grid" defaultValue={['1/8']}>
      <Toggle value="1/4">1/4</Toggle>
      <Toggle value="1/8">1/8</Toggle>
      <Toggle value="1/16">1/16</Toggle>
    </ToggleGroup>
  );
}
