import { Badge } from 'fader-ui';

export default function BadgeCounter() {
  return (
    <>
      <Badge variant="counter">3 / 8</Badge>
      <Badge variant="counter">v2.1</Badge>
      <Badge variant="counter">12 takes</Badge>
      <Badge>Draft</Badge>
    </>
  );
}
