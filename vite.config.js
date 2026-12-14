import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { copyFileSync, mkdirSync } from 'fs';

const rootDir = import.meta.dirname;

function copyRibbonCssPlugin() {
  return {
    name: 'copy-ribbon-css',
    closeBundle() {
      mkdirSync(resolve(rootDir, 'dist'), { recursive: true });
      copyFileSync(
        resolve(rootDir, 'src/styles/ribbon.css'),
        resolve(rootDir, 'dist/ribbon.css')
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), copyRibbonCssPlugin()],
  build: {
    lib: {
      entry: {
        react: resolve(rootDir, 'src/react/index.js'),
        'web-component': resolve(rootDir, 'src/web-component/office-ribbon.js'),
      },
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
    },
  },
});
