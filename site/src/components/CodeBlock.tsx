import { Button } from 'fader-ui';
import { useState } from 'react';
import { highlight, type Language } from '../lib/highlight.ts';

export interface CodeBlockProps {
  code: string;
  language?: Language;
  /** A file name or short caption shown above the code. */
  title?: string;
  /** Hide the copy button (when the block sits inside a frame that already has one). */
  bare?: boolean;
}

export function CodeBlock({ code, language = 'tsx', title, bare = false }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const text = code.replace(/\n+$/, '');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be refused (insecure context, permissions); the code stays selectable.
    }
  };

  return (
    <figure className="docs-code">
      {title || !bare ? (
        <figcaption className="docs-code-bar">
          <span className="docs-code-title">{title ?? language}</span>
          {bare ? null : (
            <Button size="sm" variant="ghost" onClick={copy}>
              {copied ? 'Copied' : 'Copy'}
            </Button>
          )}
        </figcaption>
      ) : null}
      {/* A scrollable region must be reachable by keyboard, so the block is focusable. */}
      <pre tabIndex={0} aria-label={title ? `Code: ${title}` : 'Code'}>
        <code>
          {highlight(text, language).map((token, index) => (
            <span key={index} className={token.kind === 'plain' ? undefined : `tok-${token.kind}`}>
              {token.text}
            </span>
          ))}
        </code>
      </pre>
      <span className="docs-sr-only" role="status">
        {copied ? 'Copied to the clipboard' : ''}
      </span>
    </figure>
  );
}
