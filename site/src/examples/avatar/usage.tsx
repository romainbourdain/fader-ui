import { Avatar } from 'fader-ui';

export default function AvatarUsage() {
  return (
    <Avatar.Root size="md">
      <Avatar.Image src="/people/ada.jpg" alt="Ada Moreau" />
      <Avatar.Fallback delay={300} role="img" aria-label="Ada Moreau">
        AM
      </Avatar.Fallback>
    </Avatar.Root>
  );
}
