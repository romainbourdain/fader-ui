import { components } from './components.tsx';

export interface NavItem {
  title: string;
  path: string;
}
export interface NavGroup {
  title: string;
  items: NavItem[];
}

const items: NavItem[] = [...components].sort((a, b) => a.name.localeCompare(b.name)).map((c) => ({ title: c.name, path: `/components/${c.slug}` }));

export const nav: NavGroup[] = [{ title: 'Components', items }];

export const flatNav = items;

/** Where `/` goes: the first component. */
export const homePath = items[0]?.path ?? '/';
