import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';

const load = createRequire(__filename);
load.extensions['.css'] = (module) => {
  module.exports = {};
};
const DensitySwitcher: typeof import('../components/bento/DensitySwitcher').default =
  load('../components/bento/DensitySwitcher').default;

test('initial density selects its record and keeps instances independent', () => {
  const html = renderToStaticMarkup(
    <>
      <DensitySwitcher initialDensity="compact" />
      <DensitySwitcher initialDensity="comfortable" />
    </>,
  );
  const names = [...html.matchAll(/name="([^"]+-density)"/g)].map((match) => match[1]);
  const checked = [...html.matchAll(/<input\b[^>]*>/g)]
    .map((match) => match[0])
    .filter((input) => /\bchecked(?:=""|(?=[\s/>]))/.test(input))
    .map((input) => /value="([^"]+)"/.exec(input)?.[1]);
  const records = [...html.matchAll(/<article[^>]*aria-hidden="(true|false)"[^>]*data-density="([^"]+)"/g)];
  const visible = records.filter((record) => record[1] === 'false').map((record) => record[2]);

  assert.equal(new Set(names).size, 2);
  assert.equal(names.length, 6);
  assert.deepEqual(checked, ['compact', 'comfortable']);
  assert.deepEqual(visible, ['compact', 'comfortable']);
  assert.equal(records.length, 6);
});
