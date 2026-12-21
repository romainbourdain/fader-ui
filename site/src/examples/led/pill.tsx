import { Led } from 'fader-ui';

export default function LedPill() {
  return (
    <>
      <Led shape="pill" lit />
      <Led shape="pill" tone="danger" lit />
      <Led shape="pill" />
    </>
  );
}
