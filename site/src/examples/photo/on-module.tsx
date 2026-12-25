import { Card, Photo } from 'fader-ui';

const hills = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#f7d9a8"/><circle cx="268" cy="150" r="34" fill="#fff4d8"/><path d="M0 180Q70 120 150 165T300 150T400 160V300H0z" fill="#8e9f86"/><path d="M0 205Q90 160 190 200T400 190V300H0z" fill="#5f7a68"/><rect y="228" width="400" height="72" fill="#7fa6b0"/></svg>',
)}`;
const night = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#22264a"/><circle cx="320" cy="64" r="26" fill="#f6efd2"/><path d="M0 300V190h40v-40h36v60h30V120h44v70h24v-50h40v80h28V160h38v40h30v-60h90v160z" fill="#0e1024"/><path d="M116 136h8v8h-8zM190 156h8v8h-8zM290 176h8v8h-8zM52 170h8v8h-8z" fill="#ffd77a"/></svg>',
)}`;

export default function PhotoOnModule() {
  return (
    <Card.Root variant="module" tone="teal">
      <Card.Body>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 12rem)', gap: '1.5rem', alignItems: 'start' }}>
          <Photo src={hills} alt="Green hills at dusk above a still lake" caption="Lake Orta, June" tilt="left" />
          <Photo variant="screen" bezel src={night} alt="A city skyline at night under a crescent moon" caption="Late news" />
        </div>
      </Card.Body>
    </Card.Root>
  );
}
