import { Avatar } from 'fader-ui';

export default function AvatarUsage() {
  return (
    <Avatar.Root size="md">
      <Avatar.Image src="/people/ada.jpg" alt="Ada Moreau" />
      <Avatar.Fallback delay={300}>AM</Avatar.Fallback>
    </Avatar.Root>
  );
}
