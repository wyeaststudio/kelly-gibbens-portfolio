import assert from 'node:assert/strict';
import { test } from 'node:test';
import { patternKeyboardShortcuts, patterns } from '../content/data/portfolio';
import { findPattern, readPatternNarrative } from '../lib/patterns';

test('each registered pattern resolves to its own narrative and keyboard guidance', async () => {
  for (const pattern of patterns) {
    assert.equal(findPattern(pattern.slug)?.componentKey, pattern.componentKey);
    const narrative = await readPatternNarrative(pattern);
    assert.ok(narrative.trim().length > 0, `${pattern.slug} has no narrative`);
    assert.ok(patternKeyboardShortcuts[pattern.componentKey].length > 0);
  }
});

test('unknown and path-like slugs do not resolve to a pattern', () => {
  assert.equal(findPattern('not-a-pattern'), undefined);
  assert.equal(findPattern('../package'), undefined);
  assert.equal(findPattern('token-inspector'), undefined);
  assert.equal(findPattern('density-switcher'), undefined);
});
