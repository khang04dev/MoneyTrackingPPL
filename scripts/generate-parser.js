import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = fileURLToPath(new URL('../web/generated/', import.meta.url));
const jar = process.env.MONEY_CHAT_ANTLR_JAR || fileURLToPath(
  new URL('../.tools/antlr-4.13.2-complete.jar', import.meta.url),
);
mkdirSync(output, { recursive: true });
// Generate the lexer first: the parser consumes its .tokens vocabulary via -lib.
for (const grammar of ['MoneyChatLexer', 'MoneyChatParser']) {
  const result = spawnSync('java', [
    '-XX:+UseSerialGC', '-Xmx128m', '-jar', jar, '-Dlanguage=JavaScript', '-no-listener', '-Xexact-output-dir',
    '-Werror', '-lib', output, '-o', output, `grammar/${grammar}.g4`,
  ], { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
    break;
  }
  // Normalize ANTLR's generated whitespace so regeneration passes diff checks.
  const sourceFile = new URL(`../web/generated/${grammar}.js`, import.meta.url);
  const source = readFileSync(sourceFile, 'utf8')
    .replace(/[ \t]+$/gm, '')
    .replace(/^[ \t]+/gm, (indent) => indent.replaceAll('\t', '    '));
  writeFileSync(sourceFile, source);
}
