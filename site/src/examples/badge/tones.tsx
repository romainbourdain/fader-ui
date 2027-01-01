import { Badge } from 'fader-ui';

export default function BadgeTones() {
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
      <Badge>Draft</Badge>
      <Badge tone="success">Synced</Badge>
      <Badge tone="warning">Clipping</Badge>
      <Badge tone="danger">Offline</Badge>
    </div>
  );
}
