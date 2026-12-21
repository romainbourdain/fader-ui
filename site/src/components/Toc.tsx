import { useEffect, useState } from 'react';
import { Link, useRoute } from '../lib/router.tsx';

interface Heading {
  id: string;
  title: string;
  level: number;
}

/** "On this page": the headings of the rendered page, with the one being read marked. */
export function Toc() {
  const { path } = useRoute();
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState<string>();

  useEffect(() => {
    let observer: IntersectionObserver | undefined;
    // Read the headings after the page has painted, so the lists of every page are complete.
    const frame = requestAnimationFrame(() => {
      const found = [...document.querySelectorAll<HTMLElement>('main [data-toc]')].map((el) => ({
        id: el.id,
        title: el.textContent ?? '',
        level: Number(el.tagName.slice(1)),
      }));
      setHeadings(found);
      setActive(found[0]?.id);
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
          if (visible) setActive(visible.target.id);
        },
        { rootMargin: '0px 0px -70% 0px' },
      );
      for (const heading of found) {
        const el = document.getElementById(heading.id);
        if (el) observer.observe(el);
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [path]);

  if (headings.length < 2) return null;
  return (
    <nav className="docs-toc" aria-label="On this page">
      <h2 className="docs-nav-title">On this page</h2>
      <ul>
        {headings.map((heading) => (
          <li key={heading.id} data-level={heading.level}>
            <Link to={path} anchor={heading.id} aria-current={heading.id === active ? 'location' : undefined}>
              {heading.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
