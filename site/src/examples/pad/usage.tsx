import { Pad } from 'fader-ui';

export default function PadUsage() {
  return <Pad onClick={() => console.log('kick')}>Kick</Pad>;
}
