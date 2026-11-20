import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, realpath, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const project = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const web = join(project, 'web');
const dist = join(project, 'dist');
const icons = [
  'arrow-down-left', 'arrow-up-right', 'calendar-days', 'car-front', 'check', 'chevron-down',
  'circle-help', 'coffee', 'house', 'layout-grid', 'list', 'message-circle', 'piggy-bank',
  'plus', 'receipt-text', 'send', 'shopping-bag', 'sparkles', 'wallet', 'x', 'zap',
];
const symbols = await Promise.all(icons.map(async (name) => {
  const svg = await readFile(join(project, 'node_modules/lucide-static/icons', `${name}.svg`), 'utf8');
  const contents = svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.lastIndexOf('</svg>'));
  return `<symbol id="${name}" viewBox="0 0 24 24">${contents}</symbol>`;
}));
const sources = (await readdir(web, { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile() && !/\.(?:interp|tokens)$/.test(entry.name))
  .map((entry) => relative(web, join(entry.parentPath, entry.name)).split(sep).join('/'))
  .filter((name) => name !== 'index.html')
  .sort();
const assets = new Map(await Promise.all(sources.map(async (name) => [
  name, await readFile(join(web, name)),
])));
assets.set('vendor/antlr4.mjs', await readFile(join(project, 'node_modules/antlr4/dist/antlr4.web.mjs')));
assets.set('vendor/lucide-license.txt', await readFile(join(project, 'node_modules/lucide-static/LICENSE')));
assets.set('icons.svg', Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('')}</svg>`));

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
