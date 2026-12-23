import { Textarea } from 'fader-ui';

export default function TextareaDefault() {
  return <Textarea aria-label="Session notes" placeholder="Notes for the next take" style={{ inlineSize: '22rem', maxInlineSize: '100%' }} />;
}
