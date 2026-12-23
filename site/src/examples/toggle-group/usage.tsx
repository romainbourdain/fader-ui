import { Toggle, ToggleGroup } from 'fader-ui';

export default function ToggleGroupUsage() {
  return (
    <ToggleGroup aria-label="Grid" defaultValue={['1/8']} onValueChange={(value) => console.log(value)}>
      <Toggle value="1/4">1/4</Toggle>
      <Toggle value="1/8">1/8</Toggle>
      <Toggle value="1/16">1/16</Toggle>
    </ToggleGroup>
  );
}
