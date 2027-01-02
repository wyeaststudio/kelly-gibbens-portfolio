import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import { pickAddOn, selectionForMode } from '../components/patterns/selectCardsData';

const load = createRequire(__filename);
load.extensions['.css'] = (module) => {
  module.exports = {};
};
const SelectCards: typeof import('../components/patterns/SelectCards').default =
  load('../components/patterns/SelectCards').default;

test('single selection replaces the pick and multiple selection toggles it', () => {
  assert.deepEqual(pickAddOn(['reports'], 'alerts', 'single'), ['alerts']);
  assert.deepEqual(pickAddOn(['reports'], 'alerts', 'multiple'), ['reports', 'alerts']);
  assert.deepEqual(pickAddOn(['reports', 'alerts'], 'reports', 'multiple'), ['alerts']);
});

test('switching to single selection keeps the most recent pick', () => {
  assert.deepEqual(selectionForMode(['exports', 'reports'], 'single'), ['reports']);
  assert.deepEqual(selectionForMode([], 'single'), []);
  assert.deepEqual(selectionForMode(['reports'], 'multiple'), ['reports']);
});

test('every card is its own Tab stop and keeps its title and position', () => {
  const html = renderToStaticMarkup(<SelectCards />);
  const cards = html.match(/<input[^>]+aria-labelledby="[^"]+-title"[^>]*>/g) ?? [];

  assert.equal(cards.length, 4);
  cards.forEach((card, index) => {
    assert.doesNotMatch(card, /\sname=/);
    assert.match(card, /tabindex="0"/i);
    assert.match(card, new RegExp(`aria-posinset="${index + 1}"`));
  });
});
