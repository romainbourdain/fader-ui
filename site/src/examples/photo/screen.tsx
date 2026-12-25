import { Photo } from 'fader-ui';

const night = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="400" height="300" fill="#22264a"/><circle cx="320" cy="64" r="26" fill="#f6efd2"/><path d="M0 300V190h40v-40h36v60h30V120h44v70h24v-50h40v80h28V160h38v40h30v-60h90v160z" fill="#0e1024"/><path d="M116 136h8v8h-8zM190 156h8v8h-8zM290 176h8v8h-8zM52 170h8v8h-8z" fill="#ffd77a"/></svg>',
)}`;

export default function PhotoScreen() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 14rem)', gap: '1.5rem', alignItems: 'start' }}>
      <Photo variant="screen" src={night} alt="A city skyline at night under a crescent moon" caption="Without a bezel" />
      <Photo variant="screen" bezel src={night} alt="A city skyline at night under a crescent moon" caption="With a bezel" />
    </div>
  );
}
