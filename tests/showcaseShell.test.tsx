import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import MasonryGrid from '../components/patterns/MasonryGrid';

const load = createRequire(__filename);
load.extensions['.css'] = (module) => {
  module.exports = {};
};
const ShowcaseCard: typeof import('../components/patterns/ShowcaseCard').default =
  load('../components/patterns/ShowcaseCard').default;

const pattern = {
  slug: 'combobox',
  title: 'Example pattern',
  shortSummary: 'An example problem.',
  interactionPrompt: 'Try the example.',
} as const;

test('card keeps the demo control separate from its teardown link', () => {
  const html = renderToStaticMarkup(
    <ShowcaseCard pattern={pattern}>
      <button type="button">Example control</button>
    </ShowcaseCard>,
  );

  assert.match(html, /<h3[^>]*>Example pattern<\/h3>/);
  assert.match(html, /<p[^>]*>An example problem\.<\/p>/);
  assert.match(html, /<p[^>]*>Try the example\.<\/p>/);
  assert.match(html, /<button type="button">Example control<\/button>/);
  assert.match(html, /<a[^>]*aria-label="View Example pattern"/);
  assert.match(html, /<a[^>]*href="\/patterns\/combobox"/);
  assert.doesNotMatch(html, /<a\b(?:(?!<\/a>)[^])*<button\b/);
});

test('card starts collapsed with only the demo inside the disclosure', () => {
  const html = renderToStaticMarkup(
    <ShowcaseCard pattern={pattern}>
      <button type="button">Example control</button>
    </ShowcaseCard>,
  );
  const disclosure = html.match(/<details[^>]*>[^]*<\/details>/)?.[0] ?? '';

  assert.doesNotMatch(disclosure, /^<details[^>]*\sopen/);
  assert.match(disclosure, /Example control/);
  assert.doesNotMatch(disclosure, /An example problem|href=/);
});

test('card uses a transition name based on its pattern slug', () => {
  const card = ShowcaseCard({ pattern, children: null });
  assert.equal(card.props.name, 'pattern-card-combobox');
});

test('grid fills its two columns without reordering cards', () => {
  const html = renderToStaticMarkup(
    <MasonryGrid>
      <span>First</span>
      <span>Second</span>
      <span>Third</span>
    </MasonryGrid>,
  );

  assert.match(html, /<span>First<\/span><span>Second<\/span><\/div><div[^>]*><span>Third<\/span>/);
});
