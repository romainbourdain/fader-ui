import type { ReactNode } from 'react';

export interface ExampleDoc {
  /** Example id: `button/variants` is `src/examples/button/variants.tsx`. */
  id: string;
  title: string;
  description?: ReactNode;
  /** Lay the preview out as a column. */
  stack?: boolean;
}

export interface ComponentDoc {
  slug: string;
  name: string;
  /** Other components the library exports that this page documents, such as `Radio` on the RadioGroup page. */
  alsoExports?: string[];
  /** One sentence, shown under the title. */
  description: string;
  /** The folder in `src/components/`, whose props the API tables list. */
  folder: string;
  /** The Base UI part it is built on, when there is one. */
  base?: { name: string; slug: string };
  /** The first, main example. */
  hero: ExampleDoc;
  /** Example id shown as the code of the Usage section. */
  usage: string;
  examples: ExampleDoc[];
  /** What the component does for keyboard and assistive-technology users, and what you must do. */
  accessibility: ReactNode[];
  /** Anything else worth knowing. */
  notes?: ReactNode[];
}
