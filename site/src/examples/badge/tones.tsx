import { Badge } from 'fader-ui';

export default function BadgeTones() {
  return (
    <>
      <Badge>Draft</Badge>
      <Badge tone="lilac">Selected</Badge>
      <Badge tone="success">Synced</Badge>
      <Badge tone="warning">Clipping</Badge>
      <Badge tone="danger">Offline</Badge>
    </>
  );
}
