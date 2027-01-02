import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const require = createRequire(import.meta.url);
const output = mkdtempSync(path.join(tmpdir(), 'portfolio-tests-'));

function run(args) {
  const result = spawnSync(process.execPath, args, {
    cwd: root,
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_PATH: [path.join(root, 'node_modules'), process.env.NODE_PATH]
        .filter(Boolean)
        .join(path.delimiter),
    },
  });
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
    'tests/bentoShell.test.tsx',
    'tests/multiFilterCombobox.test.tsx',
    'tests/tactileState.test.ts',
    'tests/stepperData.test.ts',
    'tests/tokenContrast.test.ts',
    'tests/densitySwitcher.test.tsx',
    'tests/scrollDataOverlay.test.tsx',
    'tests/patternContent.test.ts',
    'tests/experienceIntegration.test.tsx',
    '--module', 'commonjs',
    '--target', 'es2022',
    '--types', 'node,next',
    '--moduleResolution', 'node',
    '--jsx', 'react-jsx',
    '--outDir', output,
    '--esModuleInterop',
    '--skipLibCheck',
  ]);
  if (compiled) {
    copyFileSync(
      path.join(root, 'components', 'bento', 'DensitySwitcher.module.css'),
      path.join(output, 'components', 'bento', 'DensitySwitcher.module.css'),
    );
    copyFileSync(
      path.join(root, 'components', 'bento', 'ScrollDataOverlay.module.css'),
      path.join(output, 'components', 'bento', 'ScrollDataOverlay.module.css'),
    );
    run([
      '--test',
      path.join(output, 'tests', 'validatePortfolio.test.js'),
      path.join(output, 'tests', 'bentoShell.test.js'),
      path.join(output, 'tests', 'multiFilterCombobox.test.js'),
      path.join(output, 'tests', 'tactileState.test.js'),
      path.join(output, 'tests', 'stepperData.test.js'),
      path.join(output, 'tests', 'tokenContrast.test.js'),
      path.join(output, 'tests', 'densitySwitcher.test.js'),
      path.join(output, 'tests', 'scrollDataOverlay.test.js'),
      path.join(output, 'tests', 'patternContent.test.js'),
      path.join(output, 'tests', 'experienceIntegration.test.js'),
    ]);
  }
} finally {
  rmSync(output, { recursive: true, force: true });
}
