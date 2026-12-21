import type { ComponentType } from 'react';

// Every example is a real component (rendered in the preview) and its own source text (shown as the
// code), so what the page shows is what runs. Examples live in src/examples/<component>/<name>.tsx.
const modules = import.meta.glob<{ default: ComponentType }>('../examples/**/*.tsx', { eager: true });
const sources = import.meta.glob<string>('../examples/**/*.tsx', { eager: true, query: '?raw', import: 'default' });

const idOf = (path: string) => path.replace('../examples/', '').replace(/\.tsx$/, '');

export interface Example {
  id: string;
  Component: ComponentType;
  source: string;
}

export function getExample(id: string): Example {
  const path = `../examples/${id}.tsx`;
  const module = modules[path];
  const source = sources[path];
  if (!module || source === undefined) throw new Error(`Missing example "${id}" (site/src/examples/${id}.tsx)`);
  return { id, Component: module.default, source: source.trim() };
}

export const exampleIds = Object.keys(modules).map(idOf);
