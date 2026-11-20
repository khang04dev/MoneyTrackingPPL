import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = fileURLToPath(new URL('../web/generated/', import.meta.url));
const jar = process.env.MONEY_CHAT_ANTLR_JAR || fileURLToPath(
  new URL('../.tools/antlr-4.13.2-complete.jar', import.meta.url),
);
mkdirSync(output, { recursive: true });
const result = spawnSync('java', [
  '-XX:+UseSerialGC', '-Xmx128m', '-jar', jar, '-Dlanguage=JavaScript', '-no-listener', '-Xexact-output-dir',
  '-Werror', '-o', output, 'grammar/MoneyChat.g4',
], { cwd: root, stdio: 'inherit' });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
