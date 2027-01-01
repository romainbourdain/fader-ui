import { Badge } from 'fader-ui';

// The page gives each bus a colour, and says so: the badges are the key.
const buses = [
  { name: 'Drums', tone: 'teal' },
  { name: 'Bass', tone: 'coral' },
  { name: 'Keys', tone: 'orange' },
  { name: 'Vocals', tone: 'lilac' },
] as const;

export default function BadgeAccents() {
  return (
    <dl style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'center', margin: 0 }}>
      <dt>Buses</dt>
      {buses.map((bus) => (
        <dd key={bus.name} style={{ margin: 0 }}>
          <Badge tone={bus.tone}>{bus.name}</Badge>
        </dd>
      ))}
    </dl>
  );
}
