import { Badge } from 'fader-ui';
import { CodeBlock } from '../components/CodeBlock.tsx';
import { Rich } from '../components/Rich.tsx';
import { Preview } from '../components/Preview.tsx';
import { PropsTable } from '../components/PropsTable.tsx';
import { Section } from '../components/Section.tsx';
import { REPO_URL } from '../components/Header.tsx';
import type { ComponentDoc } from '../content/types.ts';
import { flatNav } from '../content/nav.ts';
import { getExample } from '../lib/examples.ts';
import { Link } from '../lib/router.tsx';

export function ComponentPage({ doc }: { doc: ComponentDoc }) {
  const items = flatNav.filter((item) => item.path.startsWith('/components/'));
  const index = items.findIndex((item) => item.path === `/components/${doc.slug}`);
  const previous = items[index - 1];
  const next = items[index + 1];

  return (
    <article className="docs-prose">
      <header>
        <h1>{doc.name}</h1>
        <p className="docs-lead">{doc.description}</p>
        <p className="docs-links">
          {doc.base ? (
            <a href={`https://base-ui.com/react/components/${doc.base.slug}`} target="_blank" rel="noreferrer">
              <Badge>Built on Base UI {doc.base.name}</Badge>
            </a>
          ) : (
            <Badge>Custom, no Base UI part</Badge>
          )}{' '}
          <a href={`${REPO_URL}/tree/main/src/components/${doc.folder}`} target="_blank" rel="noreferrer">
            <Badge>Source</Badge>
          </a>
        </p>
      </header>

      <Preview example={doc.hero.id} stack={doc.hero.stack ?? false} />

      <Section id="installation" title="Installation">
        <p>
          {doc.name} ships with the library: import it, and import <code>fader-ui/styles.css</code> once at the entry point of your app. The package is not published to npm yet.
        </p>
        <CodeBlock language="tsx" code={`import { ${[doc.name, ...(doc.alsoExports ?? [])].sort().join(', ')} } from 'fader-ui';`} />
      </Section>

      <Section id="usage" title="Usage">
        <CodeBlock code={getExample(doc.usage).source} />
      </Section>

      <Section id="examples" title="Examples">
        {doc.examples.map((example) => (
          <Section key={example.id} id={example.id.split('/')[1] ?? example.id} title={example.title} level={3}>
            {example.description ? (
              <p>
                <Rich>{example.description}</Rich>
              </p>
            ) : null}
            <Preview example={example.id} stack={example.stack ?? false} />
          </Section>
        ))}
      </Section>

      <Section id="api" title="API reference">
        <p>
          Props are read from the source, so they always match the code. Every component accepts <code>className</code>, appended after its own class.
        </p>
        <PropsTable folder={doc.folder} />
      </Section>

      <Section id="accessibility" title="Accessibility">
        <ul>
          {doc.accessibility.map((line, i) => (
            <li key={i}>
              <Rich>{line}</Rich>
            </li>
          ))}
        </ul>
      </Section>

      {doc.notes?.length ? (
        <Section id="notes" title="Notes">
          <ul>
            {doc.notes.map((line, i) => (
              <li key={i}>
              <Rich>{line}</Rich>
            </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <nav className="docs-pager" aria-label="Component pages">
        {previous ? (
          <Link to={previous.path} rel="prev">
            <span>Previous</span>
            {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={next.path} rel="next" data-next>
            <span>Next</span>
            {next.title}
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
