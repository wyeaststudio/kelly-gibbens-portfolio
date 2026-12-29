import { experience } from '@/content/data/experience';
import { patterns } from '@/content/data/patterns';
import { siteSettings } from '@/content/data/siteSettings';
import { skillGroups } from '@/content/data/skillGroups';
import type {
  ExperienceEntry,
  PatternMetadata,
  PatternSlug,
  SkillGroup,
  SiteSettings,
} from '@/lib/content/types';

export function getSiteSettings(): SiteSettings {
  return siteSettings;
}

export function getSkillGroups(): readonly SkillGroup[] {
  return [...skillGroups].sort((left, right) => left.order - right.order);
}

export function getExperience(): readonly ExperienceEntry[] {
  return [...experience].sort((left, right) => left.order - right.order);
}

export function getPatterns(): readonly PatternMetadata[] {
  return [...patterns].sort((left, right) => left.order - right.order);
}

export function getPatternBySlug(
  slug: PatternSlug,
): PatternMetadata | undefined {
  return patterns.find((pattern) => pattern.slug === slug);
}
