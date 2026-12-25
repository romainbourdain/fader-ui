import { Photo } from 'fader-ui';

const hills = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#f7d9a8"/><circle cx="268" cy="150" r="34" fill="#fff4d8"/><path d="M0 180Q70 120 150 165T300 150T400 160V300H0z" fill="#8e9f86"/><path d="M0 205Q90 160 190 200T400 190V300H0z" fill="#5f7a68"/><rect y="228" width="400" height="72" fill="#7fa6b0"/></svg>',
)}`;

export default function PhotoTilt() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 11rem)', gap: '1rem' }}>
      <Photo src={hills} alt="Green hills at dusk above a still lake" caption="left" tilt="left" tape="corners" />
      <Photo src={hills} alt="Green hills at dusk above a still lake" caption="none" />
      <Photo src={hills} alt="Green hills at dusk above a still lake" caption="right" tilt="right" />
    </div>
  );
}
