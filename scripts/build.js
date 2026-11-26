import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const project = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const web = join(project, 'web');
const dist = join(project, 'dist');
const icons = [
  'arrow-down-left', 'arrow-up-right', 'calendar-days', 'car-front', 'check', 'chevron-down',
  'circle-help', 'coffee', 'house', 'layout-grid', 'list', 'message-circle', 'piggy-bank',
  'plus', 'receipt-text', 'send', 'shopping-bag', 'sparkles', 'wallet', 'x', 'zap', 'database', 'shield-check',
];
const symbols = await Promise.all(icons.map(async (name) => {
  const svg = await readFile(join(project, 'node_modules/lucide-static/icons', `${name}.svg`), 'utf8');
  const contents = svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.lastIndexOf('</svg>'));
  return `<symbol id="${name}" viewBox="0 0 24 24">${contents}</symbol>`;
}));
const sources = (await readdir(web, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile() && !/\.(?:interp|tokens)$/.test(entry.name))
  .map((entry) => relative(web, join(entry.parentPath, entry.name)).split(sep).join('/'))
  .filter((name) => !['index.html', 'service-worker.js', 'config.local.json', 'auth/firebase-entry.js'].includes(name))
  .sort();
const assets = new Map(await Promise.all(sources.map(async (name) => [
  name, await readFile(join(web, name)),
])));
assets.set('vendor/antlr4.mjs', await readFile(join(project, 'node_modules/antlr4/dist/antlr4.web.mjs')));
// Import maps do not apply inside module workers. Resolve the ANTLR runtime
// in copied modules while keeping generated sources and Node test imports intact.
for (const [name, contents] of assets) {
  if (!name.endsWith('.js')) continue;
  const path = `${'../'.repeat(name.split('/').length - 1) || './'}vendor/antlr4.mjs`;
  assets.set(name, Buffer.from(contents.toString().replace(/from (['"])antlr4\1/g, `from '${path}'`)));
}
assets.set('vendor/lucide-license.txt', await readFile(join(project, 'node_modules/lucide-static/LICENSE')));
assets.set('icons.svg', Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('')}</svg>`));
assets.set('vendor/sqlite3.mjs', await readFile(join(project, 'node_modules/@sqlite.org/sqlite-wasm/dist/index.mjs')));
assets.set('vendor/sqlite3.wasm', await readFile(join(project, 'node_modules/@sqlite.org/sqlite-wasm/dist/sqlite3.wasm')));
assets.set('vendor/sqlite3-opfs-async-proxy.js', await readFile(join(project, 'node_modules/@sqlite.org/sqlite-wasm/dist/sqlite3-opfs-async-proxy.js')));
assets.set('vendor/sqlite-license.txt', await readFile(join(project, 'node_modules/@sqlite.org/sqlite-wasm/LICENSE')).catch(() => Buffer.from('SQLite is in the public domain. The npm wrapper is licensed Apache-2.0. https://github.com/sqlite/sqlite-wasm')));
const firebase = await build({ entryPoints: [join(web, 'auth/firebase-entry.js')], bundle: true, format: 'esm', platform: 'browser', minify: true, write: false, legalComments: 'inline' });
assets.set('vendor/firebase.mjs', firebase.outputFiles[0].contents);
const localConfig = await readFile(join(web, 'config.local.json')).catch((error) => { if (error.code !== 'ENOENT') throw error; return null; });
if (localConfig) {
  const config = JSON.parse(localConfig);
  if (config.syncUrl && !/^https:\/\//.test(config.syncUrl) && !/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/?$/.test(config.syncUrl)) throw new Error('Sync URL must use HTTPS, or localhost for development.');
  assets.set('config.json', localConfig);
}

// Relative imports share one release directory, so every module uses the same build.
const hash = createHash('sha256');
for (const [name, contents] of assets) hash.update(`${name}\0${contents.length}\0`).update(contents);
const assetPath = `assets/${hash.digest('hex').slice(0, 16)}`;
const template = await readFile(join(web, 'index.html'), 'utf8');
const html = template.replaceAll('__ASSET_PATH__', `./${assetPath}`);

const existingDist = await realpath(dist).catch((error) => {
  if (error.code !== 'ENOENT') throw error;
  return null;
});
if (existingDist && relative(project, existingDist) !== 'dist') {
  throw new Error('The build output directory must be inside the project.');
}
await rm(dist, { recursive: true, force: true });
await Promise.all([...assets].map(async ([name, contents]) => {
  const destination = join(dist, assetPath, name);
  await mkdir(dirname(destination), { recursive: true });
  await writeFile(destination, contents);
}));
await writeFile(join(dist, 'index.html'), html);
const release = assetPath.split('/').at(-1);
const precache = ['./', './index.html', ...[...assets.keys()].map((name) => `./${assetPath}/${name}`)];
const serviceWorker = (await readFile(join(web, 'service-worker.js'), 'utf8'))
  .replace('__RELEASE__', release).replace('__PRECACHE__', JSON.stringify(precache));
await writeFile(join(dist, 'service-worker.js'), serviceWorker);
console.log(`Built Pocket Ledger ${release} with ${assets.size} offline assets.`);
