import { Avatar } from 'fader-ui';

export default function AvatarInitials() {
  // No picture: the initials show. Without a name written next to them, give them the full name.
  return (
    <Avatar.Root>
      <Avatar.Fallback role="img" aria-label="Jonas Brandt">
        JB
      </Avatar.Fallback>
    </Avatar.Root>
  );
}
