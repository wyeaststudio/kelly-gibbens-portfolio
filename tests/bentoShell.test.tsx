import assert from 'node:assert/strict';
import { test } from 'node:test';
import { renderToStaticMarkup } from 'react-dom/server';
import BentoCard from '../components/patterns/BentoCard';
import BentoGrid from '../components/patterns/BentoGrid';

const pattern = {
  slug: 'combobox',
  title: 'Example pattern',
  shortSummary: 'An example problem.',
  interactionPrompt: 'Try the example.',
} as const;

test('card keeps the demo control separate from its teardown link', () => {
  const html = renderToStaticMarkup(
    <BentoCard pattern={pattern}>
      <button type="button">Example control</button>
    </BentoCard>,
  );

  assert.match(html, /<h3[^>]*>Example pattern<\/h3>/);
  assert.match(html, /<p[^>]*>An example problem\.<\/p>/);
  assert.match(html, /<p[^>]*>Try the example\.<\/p>/);
  assert.match(html, /<button type="button">Example control<\/button>/);
  assert.match(html, /<a[^>]*href="\/patterns\/combobox"[^>]*>View Example pattern<\/a>/);
  assert.doesNotMatch(html, /<a\b[^>]*>[^]*<button\b/);
});

test('card uses a transition name based on its pattern slug', () => {
  const card = BentoCard({ pattern, children: null });
  assert.equal(card.props.name, 'pattern-card-combobox');
});

test('grid renders its cards in their supplied order', () => {
  const html = renderToStaticMarkup(
    <BentoGrid>
      <span>First</span>
      <span>Second</span>
    </BentoGrid>,
  );

  assert.match(html, /<span>First<\/span><span>Second<\/span>/);
});
