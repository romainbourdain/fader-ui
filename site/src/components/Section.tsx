import type { ReactNode } from 'react';
import { Link, useRoute } from '../lib/router.tsx';

export interface SectionProps {
  /** The anchor: `#/components/button#api`. Also what the page's table of contents lists. */
  id: string;
  title: string;
  level?: 2 | 3;
  children: ReactNode;
}

export function Section({ id, title, level = 2, children }: SectionProps) {
  const { path } = useRoute();
  const Heading = level === 2 ? 'h2' : 'h3';
  return (
    <section className="docs-section" aria-labelledby={level === 2 ? id : undefined}>
      <Heading id={id} className="docs-heading" data-toc>
        <Link to={path} anchor={id}>
          {title}
        </Link>
      </Heading>
      {children}
    </section>
  );
}
