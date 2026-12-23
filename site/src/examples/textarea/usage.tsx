import { Textarea } from 'fader-ui';

export default function TextareaUsage() {
  return <Textarea aria-label="Session notes" rows={4} onValueChange={(value) => console.log(value)} />;
}
