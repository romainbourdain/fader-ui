import { Toggle, ToggleGroup } from 'fader-ui';

const sizes = ['sm', 'md', 'lg'] as const;

export default function ToggleGroupSizes() {
  return (
    <div style={{ display: 'grid', gap: '1rem', justifyItems: 'start' }}>
      {sizes.map((size) => (
        <ToggleGroup key={size} aria-label={`Grid, ${size}`} defaultValue={['1/8']}>
          <Toggle size={size} value="1/4">
            1/4
          </Toggle>
          <Toggle size={size} value="1/8">
            1/8
          </Toggle>
          <Toggle size={size} value="1/16">
            1/16
          </Toggle>
        </ToggleGroup>
      ))}
    </div>
  );
}
