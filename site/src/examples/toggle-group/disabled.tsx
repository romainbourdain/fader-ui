import { Toggle, ToggleGroup } from 'fader-ui';

export default function ToggleGroupDisabled() {
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      <ToggleGroup aria-label="Grid" disabled defaultValue={['1/8']}>
        <Toggle value="1/4">1/4</Toggle>
        <Toggle value="1/8">1/8</Toggle>
        <Toggle value="1/16">1/16</Toggle>
      </ToggleGroup>
      <ToggleGroup aria-label="Grid with triplets" defaultValue={['1/8']}>
        <Toggle value="1/4">1/4</Toggle>
        <Toggle value="1/8">1/8</Toggle>
        <Toggle value="1/8t" disabled>
          1/8T
        </Toggle>
      </ToggleGroup>
    </div>
  );
}
