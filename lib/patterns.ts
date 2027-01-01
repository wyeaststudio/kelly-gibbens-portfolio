import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { patterns, type PatternMetadata } from '../content/data/portfolio';

export function findPattern(slug: string): PatternMetadata | undefined {
  return patterns.find((pattern) => pattern.slug === slug);
}

export function readPatternNarrative(pattern: PatternMetadata): Promise<string> {
  return readFile(path.join(process.cwd(), 'content', 'patterns', `${pattern.slug}.md`), 'utf8');
}
