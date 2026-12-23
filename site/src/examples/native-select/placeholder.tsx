import { NativeSelect } from 'fader-ui';

export default function NativeSelectPlaceholder() {
  return (
    <NativeSelect aria-label="Output" defaultValue="" style={{ inlineSize: '16rem' }}>
      <option value="" disabled>
        Choose an output
      </option>
      <option value="main">Main out 1–2</option>
      <option value="phones">Headphones</option>
    </NativeSelect>
  );
}
