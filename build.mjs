import { readFileSync, statSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));
const spritePath = resolve(__dirname, 'assets/piano-sprite.mp3');
const spriteBase64 = readFileSync(spritePath).toString('base64');

const VIRTUAL_ID = 'virtual:piano-sprite-base64';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_ID;

const banner = [
  '/*!',
  ' * Notula Music Scores for Obsidian (MIT License)',
  ' * Bravura music font outlines: Steinberg Media Technologies GmbH (SIL OFL 1.1, see OFL.txt)',
  ' * SplendidGrandPiano Steinway samples: AKAI Public Domain / kinwie (see THIRD_PARTY_NOTICES.md)',
  ' */',
].join('\n');

await build({
  root: __dirname,
  publicDir: false,
  configFile: false,
  logLevel: 'warn',
  plugins: [
    {
      name: 'inline-piano-sprite-base64',
      resolveId(id) {
        if (id === VIRTUAL_ID) return RESOLVED_VIRTUAL_ID;
        return null;
      },
      load(id) {
        if (id === RESOLVED_VIRTUAL_ID) {
          return `export default ${JSON.stringify(spriteBase64)};`;
        }
        return null;
      },
    },
  ],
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
      external: id => id === 'obsidian' || id.startsWith('@codemirror/'),
      output: {
        exports: 'auto',
        inlineDynamicImports: true,
        banner,
      },
    },
  },
});

const size = statSync(resolve(__dirname, 'main.js')).size;
console.log(`[build] main.js: ${size} B (${(size / 1024).toFixed(2)} KiB)`);
