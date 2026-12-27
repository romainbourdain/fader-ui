import { demos } from '../demos/registry.ts';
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

const demoItems: NavItem[] = demos.map((d) => ({ title: d.title, path: d.path }));

export const nav: NavGroup[] = [{ title: 'Components', items }, ...(demoItems.length > 0 ? [{ title: 'Demos', items: demoItems }] : [])];

export const flatNav = items;

/** Where `/` goes: the first component. */
export const homePath = items[0]?.path ?? '/';
