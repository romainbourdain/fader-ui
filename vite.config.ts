import { basename } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Class names are deterministic and readable: fader-<component>-<class>.
// Consumers can target them, and visual snapshots never change because of a hash.
function scopedName(name: string, filename: string): string {
  const component = basename(filename).replace(/\.module\.css$/, '').toLowerCase();
  return `fader-${component}-${name}`;
}

export default defineConfig({
  plugins: [react()],
  css: {
    modules: { generateScopedName: scopedName },
  },
  build: {
    lib: {
      entry: 'src/index.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'fader-ui',
    },
    rollupOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^@base-ui\/react($|\/)/],
      output: { banner: '"use client";' },
    },
    sourcemap: true,
  },
  test: {
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
    setupFiles: ['./vitest.setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
});
