import { Avatar } from 'fader-ui';

const people = [
  { tone: 'neutral', initials: 'AM', name: 'Ada Moreau' },
  { tone: 'teal', initials: 'JB', name: 'Jonas Brandt' },
  { tone: 'coral', initials: 'LK', name: 'Lea Kovač' },
  { tone: 'orange', initials: 'TO', name: 'Tomás Ortiz' },
  { tone: 'lilac', initials: 'NS', name: 'Noor Saleh' },
] as const;

export default function AvatarTones() {
  return (
    <>
      {people.map((person) => (
        <Avatar.Root key={person.tone} tone={person.tone}>
          <Avatar.Fallback role="img" aria-label={person.name}>
            {person.initials}
          </Avatar.Fallback>
        </Avatar.Root>
      ))}
    </>
  );
}
