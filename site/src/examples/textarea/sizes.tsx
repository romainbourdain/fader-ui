import { Input, Textarea } from 'fader-ui';

const sizes = ['sm', 'md', 'lg'] as const;

export default function TextareaSizes() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', alignItems: 'start', inlineSize: '28rem', maxInlineSize: '100%' }}>
      {sizes.map((size) => [
        <Textarea key={`${size}-textarea`} size={size} rows={1} aria-label={`Textarea, ${size}`} placeholder={`Textarea ${size}`} />,
        <Input key={`${size}-input`} size={size} aria-label={`Input, ${size}`} placeholder={`Input ${size}`} />,
      ])}
    </div>
  );
}
