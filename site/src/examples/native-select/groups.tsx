import { NativeSelect } from 'fader-ui';

export default function NativeSelectGroups() {
  return (
    <NativeSelect aria-label="Send to" defaultValue="bus-a" style={{ inlineSize: '16rem' }}>
      <optgroup label="Outputs">
        <option value="main">Main out 1–2</option>
        <option value="phones">Headphones</option>
      </optgroup>
      <optgroup label="Buses">
        <option value="bus-a">Bus A</option>
        <option value="bus-b">Bus B</option>
      </optgroup>
    </NativeSelect>
  );
}
