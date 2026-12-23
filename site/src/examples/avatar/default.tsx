import { Avatar } from 'fader-ui';

// A portrait drawn for these docs, as a data URL. In an app, this is the URL of the person’s picture.
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#7fb8ad"/><circle cx="32" cy="26" r="12" fill="#f3e6d6"/><path d="M10 64c2-14 11-21 22-21s20 7 22 21z" fill="#3d3a36"/></svg>',
)}`;

export default function AvatarDefault() {
  return (
    <Avatar.Root>
      <Avatar.Image src={portrait} alt="Ada Moreau" />
      <Avatar.Fallback role="img" aria-label="Ada Moreau">
        AM
      </Avatar.Fallback>
    </Avatar.Root>
  );
}
