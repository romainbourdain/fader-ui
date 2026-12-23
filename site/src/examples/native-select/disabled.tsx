import { NativeSelect } from 'fader-ui';

export default function NativeSelectDisabled() {
  return (
    <NativeSelect aria-label="Clock source" disabled defaultValue="internal" style={{ inlineSize: '16rem' }}>
      <option value="internal">Internal</option>
      <option value="external">External</option>
    </NativeSelect>
  );
}
