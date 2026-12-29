import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { experience } from '../../content/data/experience';
import { patterns } from '../../content/data/patterns';
import { siteSettings } from '../../content/data/siteSettings';
import { skillGroups } from '../../content/data/skillGroups';
import type {
  PatternComponentKey,
  PatternMetadata,
  PatternSlug,
} from './types';

export interface LoadedPattern {
  metadata: PatternMetadata;
  body: string;
}

const REQUIRED_SLUGS: readonly PatternSlug[] = [
  'combobox',
  'state-machine',
  'stepper',
  'scroll-overlay',
];

const REQUIRED_COMPONENT_KEYS: readonly PatternComponentKey[] = [
  'combobox',
  'state-machine',
  'stepper',
  'scroll-overlay',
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

function validatePatterns(): void {
  const slugs = patterns.map((pattern) => pattern.slug);
  const componentKeys = patterns.map((pattern) => pattern.componentKey);

  assertUnique(slugs, 'pattern slug', 'content/data/patterns.ts');
  assertUnique(componentKeys, 'pattern component key', 'content/data/patterns.ts');

  if (patterns.length !== REQUIRED_SLUGS.length) {
    throw new Error(
      `Pattern metadata must contain exactly four records; found ${patterns.length}.`,
    );
  }

  for (const requiredSlug of REQUIRED_SLUGS) {
    if (!slugs.includes(requiredSlug)) {
      throw new Error(
        `Missing required pattern slug "${requiredSlug}" in content/data/patterns.ts.`,
      );
    }
  }

  for (const requiredKey of REQUIRED_COMPONENT_KEYS) {
    if (!componentKeys.includes(requiredKey)) {
      throw new Error(
        `Missing required pattern component key "${requiredKey}" in content/data/patterns.ts.`,
      );
    }
  }

  for (const pattern of patterns) {
    if (pattern.slug !== pattern.componentKey) {
      throw new Error(
        `Pattern "${pattern.slug}" has mismatched component key "${pattern.componentKey}" in content/data/patterns.ts.`,
      );
    }

    if (pattern.order <= 0) {
      throw new Error(
        `Pattern "${pattern.slug}" must have a positive order in content/data/patterns.ts.`,
      );
    }

    if (!Number.isInteger(pattern.order)) {
      throw new Error(
        `Pattern "${pattern.slug}" must have a positive integer order in content/data/patterns.ts.`,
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
    'content/data/patterns.ts',
  );
}

function validateExperience(): void {
  const requiredKeys = [
    'wyeast-digital-studio',
    'nike',
    'driveway-lithia',
    'cloubolt',
    'nwea',
    'vml',
    'red-fuse',
  ];

  assertUnique(
    experience.map((entry) => entry.key),
    'experience key',
    'content/data/experience.ts',
  );

  if (experience.length !== 7) {
    throw new Error(
      `Experience must contain exactly seven records; found ${experience.length}.`,
    );
  }

  for (const requiredKey of requiredKeys) {
    if (!experience.some((entry) => entry.key === requiredKey)) {
      throw new Error(
        `Missing required experience key "${requiredKey}" in content/data/experience.ts.`,
      );
    }
  }

  const datePattern = /^\d{4}-\d{2}$/;

  for (const entry of experience) {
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

function validatePairing(): readonly LoadedPattern[] {
  const contentDirectory = path.join(process.cwd(), 'content', 'patterns');
  const markdownFiles = readdirSync(contentDirectory)
    .filter((fileName) => fileName.endsWith('.md'))
    .sort();
  const expectedFiles = REQUIRED_SLUGS.map((slug) => `${slug}.md`);

  for (const fileName of markdownFiles) {
    if (!expectedFiles.includes(fileName)) {
      throw new Error(`Orphaned pattern Markdown file "${path.join(contentDirectory, fileName)}".`);
    }
  }

  for (const fileName of expectedFiles) {
    if (!markdownFiles.includes(fileName)) {
      throw new Error(`Missing pattern Markdown body "${path.join(contentDirectory, fileName)}".`);
    }
  }

  return [...patterns]
    .sort((left, right) => left.order - right.order)
    .map((pattern) => {
      const filePath = path.join(contentDirectory, `${pattern.slug}.md`);
      const body = readFileSync(filePath, 'utf8');

      if (body.startsWith('---')) {
        throw new Error(
          `Pattern Markdown "${filePath}" must not contain YAML frontmatter.`,
        );
      }

      if (body.trim().length === 0) {
        throw new Error(
          `Pattern Markdown "${filePath}" has an empty narrative body.`,
        );
      }

      if (body.includes('[TODO')) {
        throw new Error(
          `Pattern Markdown "${filePath}" contains unresolved [TODO] placeholders.`,
        );
      }

      return { metadata: pattern, body };
    });
}

export function validateContent(): readonly LoadedPattern[] {
  assertNoUnresolvedPlaceholders('siteSettings', siteSettings);
  assertNoUnresolvedPlaceholders('skillGroups', skillGroups);
  assertNoUnresolvedPlaceholders('experience', experience);
  assertNoUnresolvedPlaceholders('pattern metadata', patterns);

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
    'content/data/skillGroups.ts',
  );

  for (const group of skillGroups) {
    if (group.skills.length === 0) {
      throw new Error(
        `Skill group "${group.key}" must contain at least one skill.`,
      );
    }
  }

  validateExperience();
  validatePatterns();
  return validatePairing();
}

export const loadedContent = validateContent();
