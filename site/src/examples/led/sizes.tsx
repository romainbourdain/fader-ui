import { Led } from 'fader-ui';

export default function LedSizes() {
  return (
    <>
      <span style={{ fontSize: '0.8125rem' }}>
        <Led lit />
      </span>
      <span style={{ fontSize: '1rem' }}>
        <Led lit />
      </span>
      <span style={{ fontSize: '1.5rem' }}>
        <Led lit />
      </span>
    </>
  );
}
