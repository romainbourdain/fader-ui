import type { ComponentType } from 'react';

/** What a demo's `index.tsx` exports as `meta`, beside its page component (the default export). */
export interface DemoMeta {
  /** Shown in the demo bar, the sidebar and the browser tab. */
  title: string;
  /** One sentence: what the page shows. */
  description: string;
  /** Position in the lists; lower comes first, then by title. */
  order?: number;
}

export interface DemoDoc extends DemoMeta {
  slug: string;
  path: string;
  Page: ComponentType;
}

// Every `demos/<slug>/index.tsx` is a demo page at `#/demo/<slug>`: adding one needs no edit here,
// so demos written in parallel never touch the same file.
const modules = import.meta.glob<{ default: ComponentType; meta: DemoMeta }>('./*/index.tsx', { eager: true });

export const demos: DemoDoc[] = Object.entries(modules)
  .map(([file, mod]) => {
    const slug = file.split('/')[1] ?? file;
    if (!mod.meta || typeof mod.default !== 'function') throw new Error(`site/src/demos/${slug}/index.tsx must export the page as default and \`meta\`.`);
    return { ...mod.meta, slug, path: `/demo/${slug}`, Page: mod.default };
  })
  .sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || a.title.localeCompare(b.title));
