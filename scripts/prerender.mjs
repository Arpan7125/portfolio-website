/**
 * Writes the rendered page into dist/index.html, so the content is there
 * before (or without) JavaScript. Runs as the last step of `npm run build`.
 */
import { readFile, rm, writeFile } from 'node:fs/promises';
import { render } from '../dist-ssr/entry-server.js';

const EMPTY_ROOT = '<div id="root"></div>';
const page = new URL('../dist/index.html', import.meta.url);

const html = await readFile(page, 'utf8');
if (!html.includes(EMPTY_ROOT)) {
  throw new Error(`Cannot pre-render: ${EMPTY_ROOT} not found in dist/index.html`);
}

const app = render();
await writeFile(page, html.replace(EMPTY_ROOT, () => `<div id="root">${app}</div>`));
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true });
console.log(`Pre-rendered dist/index.html (${app.length} characters)`);
