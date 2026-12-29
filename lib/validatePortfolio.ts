import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import {
  earlierExperience,
  experience,
  patterns,
  reviewReplayFixtures,
  siteSettings,
  skillGroups,
} from '../content/data/portfolio';
import type {
  ExperienceEntry,
  PatternComponentKey,
  PatternMetadata,
  ReviewReplayFixture,
  SiteSettings,
  SkillGroup,
} from '../content/data/portfolio';

const REQUIRED_SLUGS: readonly PatternComponentKey[] = [
  'combobox',
  'state-machine',
  'stepper',
  'ai-review-streamer',
];

function collectStrings(value: unknown): readonly string[] {
  if (typeof value === 'string') {
    return [value];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => collectStrings(item));
  }

  if (value && typeof value === 'object') {
    return Object.values(value).flatMap((item) => collectStrings(item));
  }

  return [];
}

function assertNoUnresolvedPlaceholders(label: string, value: unknown): void {
  const unresolved = collectStrings(value).filter((item) => item.includes('[TODO'));

  if (unresolved.length > 0) {
    throw new Error(
      `${label} contains unresolved required placeholders: ${[...new Set(unresolved)].join(', ')}`,
    );
  }
}

function assertUnique(
  values: readonly string[],
  label: string,
  recordLabel: string,
): void {
  const seen = new Set<string>();

  for (const value of values) {
    if (seen.has(value)) {
      throw new Error(`Duplicate ${label} "${value}" in ${recordLabel}.`);
    }
    seen.add(value);
  }
}

function validatePatterns(patterns: readonly PatternMetadata[]): void {
  const slugs = patterns.map((pattern) => pattern.slug);
  const componentKeys = patterns.map((pattern) => pattern.componentKey);

  assertUnique(slugs, 'pattern slug', 'content/data/portfolio.ts');
  assertUnique(componentKeys, 'pattern component key', 'content/data/portfolio.ts');

  if (patterns.length !== REQUIRED_SLUGS.length) {
    throw new Error(
      `Pattern metadata must contain exactly four records; found ${patterns.length}.`,
    );
  }

  for (const requiredSlug of REQUIRED_SLUGS) {
    if (!slugs.includes(requiredSlug)) {
      throw new Error(
        `Missing required pattern slug "${requiredSlug}" in content/data/portfolio.ts.`,
      );
    }
  }

  for (const requiredKey of REQUIRED_SLUGS) {
    if (!componentKeys.includes(requiredKey)) {
      throw new Error(
        `Missing required pattern component key "${requiredKey}" in content/data/portfolio.ts.`,
      );
    }
  }

  for (const pattern of patterns) {
    if (pattern.slug !== pattern.componentKey) {
      throw new Error(
        `Pattern "${pattern.slug}" has mismatched component key "${pattern.componentKey}" in content/data/portfolio.ts.`,
      );
    }

    if (pattern.order <= 0) {
      throw new Error(
        `Pattern "${pattern.slug}" must have a positive order in content/data/portfolio.ts.`,
      );
    }

    if (!Number.isInteger(pattern.order)) {
      throw new Error(
        `Pattern "${pattern.slug}" must have a positive integer order in content/data/portfolio.ts.`,
      );
    }

    if (pattern.tags.length === 0) {
      throw new Error(
        `Pattern "${pattern.slug}" must include at least one tag.`,
      );
    }

    const provenance: unknown = pattern.provenance;

    if (provenance !== 'original' && provenance !== 'recreation') {
      throw new Error(
        `Pattern "${pattern.slug}" has invalid provenance "${pattern.provenance}".`,
      );
    }
  }

  assertUnique(
    patterns.map((pattern) => String(pattern.order)),
    'pattern order',
    'content/data/portfolio.ts',
  );
}

function validateExperience(
  experience: readonly ExperienceEntry[],
  earlier: { isCompact: boolean; entries: readonly ExperienceEntry[] },
): void {
  const requiredKeys = [
    'wyeast-digital-studio',
    'nike',
    'driveway-lithia',
    'cloubolt',
    'nwea',
    'vml',
    'red-fuse',
  ];
  const compactKeys = ['nwea', 'vml', 'red-fuse'];
  const entries = [...experience, ...earlier.entries];

  assertUnique(
    entries.map((entry) => entry.key),
    'experience key',
    'content/data/portfolio.ts',
  );

  if (entries.length !== 7) {
    throw new Error(
      `Experience must contain exactly seven records; found ${entries.length}.`,
    );
  }

  for (const requiredKey of requiredKeys) {
    if (!entries.some((entry) => entry.key === requiredKey)) {
      throw new Error(
        `Missing required experience key "${requiredKey}" in content/data/portfolio.ts.`,
      );
    }
  }

  if (!earlier.isCompact || earlier.entries.length !== compactKeys.length) {
    throw new Error('Earlier experience must be a compact group of three entries.');
  }
  for (const compactKey of compactKeys) {
    if (!earlier.entries.some((entry) => entry.key === compactKey)) {
      throw new Error(
        `Earlier experience must include "${compactKey}".`,
      );
    }
  }

  const datePattern = /^\d{4}-\d{2}$/;

  for (const entry of entries) {
    if (!datePattern.test(entry.startDate)) {
      throw new Error(
        `Experience "${entry.key}" has invalid startDate "${entry.startDate}"; use YYYY-MM.`,
      );
    }

    const [startYear, startMonth] = entry.startDate.split('-').map(Number);
    if (startMonth < 1 || startMonth > 12) {
      throw new Error(
        `Experience "${entry.key}" has invalid startDate "${entry.startDate}"; month must be 01-12.`,
      );
    }
    if (!Number.isInteger(startYear)) {
      throw new Error(
        `Experience "${entry.key}" has invalid startDate "${entry.startDate}"; use YYYY-MM.`,
      );
    }

    if (entry.endDate !== null && !datePattern.test(entry.endDate)) {
      throw new Error(
        `Experience "${entry.key}" has invalid endDate "${entry.endDate}"; use YYYY-MM or null.`,
      );
    }

    if (entry.endDate !== null) {
      const [, endMonth] = entry.endDate.split('-').map(Number);
      if (endMonth < 1 || endMonth > 12) {
        throw new Error(
          `Experience "${entry.key}" has invalid endDate "${entry.endDate}"; month must be 01-12.`,
        );
      }

      const [startYear, startMonth] = entry.startDate
        .split('-')
        .map(Number);
      const [endYear, endMonthValue] = entry.endDate
        .split('-')
        .map(Number);

      if (
        endYear < startYear ||
        (endYear === startYear && endMonthValue < startMonth)
      ) {
        throw new Error(
          `Experience "${entry.key}" has endDate "${entry.endDate}" before startDate "${entry.startDate}".`,
        );
      }
    }
  }
}

interface PortfolioData {
  siteSettings: SiteSettings;
  skillGroups: readonly SkillGroup[];
  experience: readonly ExperienceEntry[];
  earlierExperience: { isCompact: boolean; entries: readonly ExperienceEntry[] };
  patterns: readonly PatternMetadata[];
  reviewReplayFixtures: readonly ReviewReplayFixture[];
}

export function validatePortfolio(
  {
    siteSettings,
    skillGroups,
    experience,
    earlierExperience,
    patterns,
    reviewReplayFixtures,
  }: PortfolioData,
  launchReady = false,
): void {
  if (launchReady) {
    assertNoUnresolvedPlaceholders('siteSettings', siteSettings);
    assertNoUnresolvedPlaceholders('skillGroups', skillGroups);
    assertNoUnresolvedPlaceholders('experience', experience);
    assertNoUnresolvedPlaceholders('earlierExperience', earlierExperience);
    assertNoUnresolvedPlaceholders('pattern metadata', patterns);
    for (const pattern of patterns) {
      const requiredText = [
        pattern.title,
        pattern.shortSummary,
        pattern.interactionPrompt,
      ];
      const requiredLists = [
        pattern.tags,
        pattern.specAndTradeoffs.constraints,
        pattern.specAndTradeoffs.decisions,
        pattern.specAndTradeoffs.tradeoffs,
        pattern.accessibilityNotes,
      ];
      if (
        requiredText.some((value) => !value.trim()) ||
        requiredLists.some(
          (items) => items.length === 0 || items.some((item) => !item.trim()),
        )
      ) {
        throw new Error(
          `Pattern "${pattern.slug}" has missing required launch content.`,
        );
      }
    }
    assertNoUnresolvedPlaceholders('review replay fixtures', reviewReplayFixtures);
  }

  for (const link of siteSettings.links) {
    let url: URL;

    try {
      url = new URL(link.url);
    } catch {
      throw new Error(
        `Site link "${link.label}" must be an absolute HTTPS URL: "${link.url}".`,
      );
    }

    if (url.protocol !== 'https:' || url.hostname.length === 0) {
      throw new Error(
        `Site link "${link.label}" must be an absolute HTTPS URL: "${link.url}".`,
      );
    }
  }

  assertUnique(
    skillGroups.map((group) => group.key),
    'skill group key',
    'content/data/portfolio.ts',
  );

  for (const group of skillGroups) {
    if (group.skills.length === 0) {
      throw new Error(
        `Skill group "${group.key}" must contain at least one skill.`,
      );
    }
  }

  validateExperience(experience, earlierExperience);
  validatePatterns(patterns);

  if (launchReady && reviewReplayFixtures.length === 0) {
    throw new Error('At least one approved review replay fixture is required.');
  }
  assertUnique(
    reviewReplayFixtures.map((fixture) => fixture.id),
    'review fixture id',
    'content/data/portfolio.ts',
  );
  for (const fixture of reviewReplayFixtures) {
    if (
      !fixture.id.trim() ||
      !fixture.target.trim() ||
      !fixture.finding.trim() ||
      !fixture.tokenDiff.trim()
    ) {
      throw new Error('Review replay fixtures must have a nonempty id, target, finding, and token diff.');
    }
  }
}

export function validatePatternBodies(
  metadata: readonly PatternMetadata[],
  directory: string,
  launchReady = false,
): void {
  const expectedFiles = metadata.map((pattern) => `${pattern.slug}.md`);
  const actualFiles = readdirSync(directory).filter((file) => file.endsWith('.md'));

  for (const file of actualFiles) {
    if (!expectedFiles.includes(file)) {
      throw new Error(`Orphaned pattern Markdown file "${path.join(directory, file)}".`);
    }
  }
  for (const file of expectedFiles) {
    const filePath = path.join(directory, file);
    if (!actualFiles.includes(file)) {
      throw new Error(`Missing pattern Markdown body "${filePath}".`);
    }
    const body = readFileSync(filePath, 'utf8');
    if (body.startsWith('---') || !body.trim()) {
      throw new Error(`Pattern Markdown "${filePath}" must have a nonempty body without frontmatter.`);
    }
    if (launchReady) {
      assertNoUnresolvedPlaceholders(`Pattern Markdown "${filePath}"`, body);
    }
  }
}

export function validatePublishedPortfolio(launchReady = false): void {
  validatePortfolio(
    {
      siteSettings,
      skillGroups,
      experience,
      earlierExperience,
      patterns,
      reviewReplayFixtures,
    },
    launchReady,
  );
  validatePatternBodies(
    patterns,
    path.join(process.cwd(), 'content', 'patterns'),
    launchReady,
  );
}
