export type AvailabilityStatus =
  | 'available'
  | 'limited'
  | 'unavailable'
  | 'not-stated';

export type LinkPlacement = 'header' | 'footer';

export interface SiteLink {
  label: string;
  url: string;
  placement: LinkPlacement;
}

export interface SiteSettings {
  title: string;
  description: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSummary: string;
  contactEmail?: string;
  links: readonly SiteLink[];
  availability: {
    status: AvailabilityStatus;
    message?: string;
  };
}

export interface Skill {
  name: string;
  description?: string;
}

export interface SkillGroup {
  key: string;
  title: string;
  order: number;
  skills: readonly Skill[];
}

export interface ExperienceEntry {
  key: string;
  organization: string;
  role: string;
  startDate: string;
  endDate: string | null;
  order: number;
  categories: readonly string[];
  summary: string;
  impact: readonly string[];
}

export type PatternComponentKey =
  | 'combobox'
  | 'state-machine'
  | 'stepper'
  | 'scroll-overlay';

export type PatternSlug =
  | 'combobox'
  | 'state-machine'
  | 'stepper'
  | 'scroll-overlay';

export interface PatternMetadata {
  slug: PatternSlug;
  category: 'interaction' | 'systems' | 'architecture';
  order: number;
  title: string;
  eyebrow: string;
  shortSummary: string;
  interactionPrompt: string;
  tags: readonly string[];
  provenance: 'original' | 'recreation';
  specAndTradeoffs: {
    constraints: readonly string[];
    decisions: readonly string[];
    tradeoffs: readonly string[];
  };
  accessibilityNotes: readonly string[];
  componentKey: PatternComponentKey;
}
