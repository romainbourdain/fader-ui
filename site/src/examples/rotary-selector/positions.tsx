import { RotarySelector } from 'fader-ui';

const words = ['Off', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'];
const first = (count: number) => words.slice(0, count).map((legend, value) => ({ value, legend }));

export default function RotarySelectorPositions() {
  return (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
      <RotarySelector label="Two" positions={first(2)} />
      <RotarySelector label="Five" positions={first(5)} defaultValue={2} />
      <RotarySelector label="Eight" positions={first(8)} defaultValue={7} />
    </div>
  );
}
