import { Avatar } from 'fader-ui';

const sizes = ['sm', 'md', 'lg'] as const;

export default function AvatarSizes() {
  return (
    <>
      {sizes.map((size) => (
        <Avatar.Root key={size} size={size} tone="teal">
          <Avatar.Fallback role="img" aria-label="Jonas Brandt">
            JB
          </Avatar.Fallback>
        </Avatar.Root>
      ))}
    </>
  );
}
