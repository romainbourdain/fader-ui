import { Input } from 'fader-ui';

export default function InputUsage() {
  return <Input size="md" aria-label="Track name" placeholder="Untitled track" onChange={(event) => console.log(event.target.value)} />;
}
