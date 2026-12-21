import { Button } from 'fader-ui';
import { useId, useState } from 'react';
import { getExample } from '../lib/examples.ts';
import { CodeBlock } from './CodeBlock.tsx';

export interface PreviewProps {
  /** Example id: `button/variants` is `site/src/examples/button/variants.tsx`. */
  example: string;
  /** Start with the code open. */
  defaultOpen?: boolean;
  /** Lay the previewed content out as a stack instead of a wrapping row. */
  stack?: boolean;
}

/** A live example above its own source. The source is the file that renders, so it cannot go stale. */
export function Preview({ example, defaultOpen = false, stack = false }: PreviewProps) {
  const { Component, source } = getExample(example);
  const [open, setOpen] = useState(defaultOpen);
  const codeId = useId();
  return (
    <div className="docs-preview">
      <div className="docs-preview-stage" data-stack={stack ? '' : undefined}>
        <Component />
      </div>
      <div className="docs-preview-bar">
        <Button size="sm" variant="ghost" aria-expanded={open} aria-controls={open ? codeId : undefined} onClick={() => setOpen((value) => !value)}>
          {open ? 'Hide code' : 'View code'}
        </Button>
      </div>
      {open ? (
        <div id={codeId}>
          <CodeBlock code={source} title={`${example.split('/').pop()}.tsx`} />
        </div>
      ) : null}
    </div>
  );
}
