import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import {
  earlierExperience,
  experience,
  patterns,
  siteSettings,
  skillGroups,
} from '../content/data/portfolio';
import { validatePatternBodies, validatePortfolio } from '../lib/validatePortfolio';

const portfolio = {
  siteSettings,
  skillGroups,
  experience,
  earlierExperience,
  patterns,
};

test('draft metadata passes structural checks but not the launch gate', () => {
  const draftPatterns = patterns.map((pattern) =>
    pattern.slug === 'combobox'
      ? { ...pattern, shortSummary: '[TODO: Review summary]' }
      : pattern,
  );
  const draftPortfolio = { ...portfolio, patterns: draftPatterns };

  assert.doesNotThrow(() => validatePortfolio(portfolio));
  assert.doesNotThrow(() => validatePortfolio(draftPortfolio));
  assert.throws(() => validatePortfolio(draftPortfolio, true), /unresolved required placeholders/);
});

test('structural checks reject mismatched pattern component keys', () => {
  const mismatchedPatterns = patterns.map((pattern) => {
    if (pattern.slug === 'combobox') return { ...pattern, componentKey: 'stepper' as const };
    if (pattern.slug === 'stepper') return { ...pattern, componentKey: 'combobox' as const };
    return pattern;
  });

  assert.throws(
    () => validatePortfolio({ ...portfolio, patterns: mismatchedPatterns }),
    /mismatched component key/,
  );
});

test('launch validation accepts completed metadata without AI replay fixtures', () => {
  const completedPatterns = patterns.map((pattern) => ({
    ...pattern,
    shortSummary: 'Example summary',
    tags: ['Example'],
    specAndTradeoffs: {
      constraints: ['Example constraint'],
      decisions: ['Example decision'],
      tradeoffs: ['Example tradeoff'],
    },
    accessibilityNotes: ['Example note'],
  }));
  const completedPortfolio = { ...portfolio, patterns: completedPatterns };

  assert.doesNotThrow(() => validatePortfolio(completedPortfolio, true));
});

test('structural checks require each new pattern', () => {
  for (const slug of ['token-inspector', 'density-switcher', 'scroll-data-overlay']) {
    assert.throws(
      () => validatePortfolio({ ...portfolio, patterns: patterns.filter((pattern) => pattern.slug !== slug) }),
      /exactly 6 records/,
    );
  }
});

test('narratives must match the registry even in draft builds', () => {
  const directory = mkdtempSync(path.join(tmpdir(), 'portfolio-test-'));
  try {
    for (const pattern of patterns) {
      writeFileSync(path.join(directory, `${pattern.slug}.md`), '[TODO: Draft narrative]');
    }
    assert.doesNotThrow(() => validatePatternBodies(patterns, directory));
    assert.throws(
      () => validatePatternBodies(patterns, directory, true),
      /unresolved required placeholders/,
    );
    writeFileSync(path.join(directory, 'orphan.md'), 'Orphan');
    assert.throws(() => validatePatternBodies(patterns, directory), /Orphaned pattern/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
