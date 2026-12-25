import { Photo } from 'fader-ui';

export default function PhotoFailed() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 13rem)', gap: '1.5rem', alignItems: 'start' }}>
      <Photo src="/missing.jpg" alt="The team at the summer offsite" caption="August" />
      <Photo variant="screen" bezel src="/missing.jpg" alt="The team at the summer offsite" />
    </div>
  );
}
