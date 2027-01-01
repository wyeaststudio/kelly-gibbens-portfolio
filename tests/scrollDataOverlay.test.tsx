import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';

const load = createRequire(__filename);
load.extensions['.css'] = (module) => {
  module.exports = {};
};
const ScrollDataOverlay: typeof import('../components/bento/ScrollDataOverlay').default =
  load('../components/bento/ScrollDataOverlay').default;

test('campaign controls and in-demo destinations remain unique across instances', () => {
  const html = renderToStaticMarkup(<><ScrollDataOverlay /><ScrollDataOverlay /></>);
  const controls = [...html.matchAll(/aria-controls="([^"]+)"/g)].map((match) => match[1]);
  const links = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);

  assert.equal(controls.length, 2);
  assert.equal(new Set(controls).size, 2);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(controls.every((id) => ids.includes(id)));
  assert.equal(new Set(links).size, 2);
  assert.ok(links.every((id) => ids.includes(id)));
  assert.equal((html.match(/aria-expanded="true"/g) ?? []).length, 2);
  assert.equal((html.match(/aria-label="Sample campaign feed"/g) ?? []).length, 2);
});
