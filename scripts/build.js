import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';

const project = new URL('../', import.meta.url);
const dist = new URL('dist/', project);
const icons = [
  'arrow-down-left', 'arrow-up-right', 'calendar-days', 'car-front', 'check', 'chevron-down',
  'circle-help', 'coffee', 'house', 'layout-grid', 'list', 'message-circle', 'piggy-bank',
  'plus', 'receipt-text', 'send', 'shopping-bag', 'sparkles', 'wallet', 'x', 'zap',
];
await mkdir(new URL('vendor/', dist), { recursive: true });
await Promise.all([
  cp(new URL('web/', project), dist, {
    recursive: true,
    filter: (source) => !/\.(?:interp|tokens)$/.test(source),
  }),
  cp(new URL('node_modules/antlr4/dist/antlr4.web.mjs', project), new URL('vendor/antlr4.mjs', dist)),
  cp(new URL('node_modules/lucide-static/LICENSE', project), new URL('vendor/lucide-license.txt', dist)),
]);
const symbols = await Promise.all(icons.map(async (name) => {
  const svg = await readFile(new URL(`node_modules/lucide-static/icons/${name}.svg`, project), 'utf8');
  const contents = svg.slice(svg.indexOf('>', svg.indexOf('<svg')) + 1, svg.lastIndexOf('</svg>'));
  return `<symbol id="${name}" viewBox="0 0 24 24">${contents}</symbol>`;
}));
await writeFile(new URL('icons.svg', dist), `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join('')}</svg>`);
