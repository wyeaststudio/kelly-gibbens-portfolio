import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const output = mkdtempSync(path.join(tmpdir(), 'portfolio-tests-'));

function run(args) {
  const result = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' });
  if (result.error) throw result.error;
  if (result.signal) throw new Error(`Test command terminated by ${result.signal}.`);
  if (result.status !== 0) {
    process.exitCode = result.status ?? 1;
    return false;
  }
  return true;
}

try {
  const compiled = run([
    require.resolve('typescript/bin/tsc'),
    'tests/validatePortfolio.test.ts',
    '--module', 'commonjs',
    '--target', 'es2022',
    '--types', 'node',
    '--moduleResolution', 'node',
    '--outDir', output,
    '--esModuleInterop',
    '--skipLibCheck',
  ]);
  if (compiled) {
    run(['--test', path.join(output, 'tests', 'validatePortfolio.test.js')]);
  }
} finally {
  rmSync(output, { recursive: true, force: true });
}
