import { Avatar } from 'fader-ui';

// A portrait drawn for these docs, as a data URL. In an app, this is the URL of the person’s picture.
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#7fb8ad"/><circle cx="32" cy="26" r="12" fill="#f3e6d6"/><path d="M10 64c2-14 11-21 22-21s20 7 22 21z" fill="#3d3a36"/></svg>',
)}`;

export default function AvatarWithName() {
  // The name is written next to the avatar, so the image's alt is empty and it is not read twice.
  return (
    <span style={{ display: 'inline-flex', gap: '0.75rem', alignItems: 'center' }}>
      <Avatar.Root size="sm">
        <Avatar.Image src={portrait} alt="" />
        <Avatar.Fallback aria-hidden="true">AM</Avatar.Fallback>
      </Avatar.Root>
      Ada Moreau
    </span>
  );
}
