import { basename, resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { propsPlugin } from './plugins/props.ts';

const root = import.meta.dirname;

// Same class names as the library build (fader-<component>-<class>), so what the docs show is what ships.
function scopedName(name: string, filename: string): string {
  const component = basename(filename).replace(/\.module\.css$/, '').toLowerCase();
  return `fader-${component}-${name}`;
}

// The docs site is its own Vite app that consumes the library from source, exactly as a consumer
// would import it (`from 'fader-ui'`). `base: './'` keeps it hostable under any sub-path.
export default defineConfig({
  root,
  base: './',
  plugins: [react(), propsPlugin(resolve(root, '../src/components'))],
  resolve: {
    // `fader-ui/styles.css` is imported on its own, as consumers do: the bare `fader-ui` import's own CSS import
    // is dropped from the production bundle, because package.json marks only CSS files as having side effects.
    alias: [
      { find: /^fader-ui$/, replacement: resolve(root, '../src/index.ts') },
      { find: /^fader-ui\/styles\.css$/, replacement: resolve(root, '../src/styles/index.css') },
    ],
  },
  css: { modules: { generateScopedName: scopedName } },
  server: { port: 6007, fs: { allow: [resolve(root, '..')] } },
  build: { outDir: resolve(root, '../site-dist'), emptyOutDir: true },
});
