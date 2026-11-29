import { readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));
const notices = readFileSync(resolve(__dirname, 'THIRD_PARTY_NOTICES.md'), 'utf8');
const smplrLicense = /^```text\n(MIT License[\s\S]*?)\n```$/m.exec(notices)?.[1];
if (!smplrLicense) throw new Error('Missing smplr MIT license in THIRD_PARTY_NOTICES.md');

await build({
  root: __dirname,
  configFile: false,
  logLevel: 'warn',
  esbuild: { pure: ['console.log', 'console.warn'] },
  build: {
    outDir: __dirname,
    emptyOutDir: false,
    target: ['es2020', 'safari14'],
    minify: 'esbuild',
    sourcemap: false,
    lib: {
      entry: resolve(__dirname, 'src/main.ts'),
      formats: ['cjs'],
      fileName: () => 'main.js',
    },
    rollupOptions: {
      external: ['obsidian'],
      output: {
        exports: 'auto',
        inlineDynamicImports: true,
        banner: `/*! smplr\n${smplrLicense}\n*/`,
      },
    },
  },
});

const size = statSync(resolve(__dirname, 'main.js')).size;
console.log(`[build] main.js: ${size} B (${(size / 1024).toFixed(2)} KiB)`);
