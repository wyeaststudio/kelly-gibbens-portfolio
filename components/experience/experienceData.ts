import {
  earlierExperience,
  experience,
  type ExperienceEntry,
} from '../../content/data/portfolio';

export const experienceFilters = [
  'All',
  'Interaction & Micro-UX',
  'Systems & A11y',
  'Architecture',
] as const;

export type ExperienceFilter = (typeof experienceFilters)[number];

export interface ExperienceGroup {
  key: string;
  title?: string;
  isCompact: boolean;
  entries: readonly ExperienceEntry[];
}

export const experienceGroups: readonly ExperienceGroup[] = [
  ...experience.map((entry) => ({
    key: entry.key,
    isCompact: false,
    entries: [entry],
  })),
  {
    key: 'earlier-experience',
    title: earlierExperience.title,
    isCompact: earlierExperience.isCompact,
    entries: earlierExperience.entries,
  },
].sort((left, right) => left.entries[0].order - right.entries[0].order);

export function getExperienceGroups(
  filter: ExperienceFilter,
): readonly ExperienceGroup[] {
  return experienceGroups
    .map((group) => ({
      ...group,
      entries: group.entries.filter(
        (entry) => filter === 'All' || entry.categories.includes(filter),
      ),
    }))
    .filter((group) => group.entries.length > 0);
}

export function formatExperienceMonth(value: string): string {
  const [year, month] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    timeZone: 'UTC',
    year: 'numeric',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}

export function formatExperienceDates(entry: ExperienceEntry): string {
  const start = formatExperienceMonth(entry.startDate);
  const end = entry.endDate
    ? formatExperienceMonth(entry.endDate)
    : 'Present';

  return `${start}–${end}`;
}

export function formatExperienceStatus(
  filter: ExperienceFilter,
  count: number,
): string {
  const discipline = filter === 'All' ? 'All disciplines' : filter;
  const roleLabel = count === 1 ? 'role' : 'roles';

  return `${discipline}: ${count} ${roleLabel} shown.`;
}
