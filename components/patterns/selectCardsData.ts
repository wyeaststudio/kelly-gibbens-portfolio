export type SelectionMode = 'single' | 'multiple';

export const addOns = [
  {
    id: 'reports',
    title: 'Scheduled reports',
    description: 'Emails the team a summary every Monday.',
    icon: 'M5 20V11m7 9V4m7 16v-6',
  },
  {
    id: 'alerts',
    title: 'Usage alerts',
    description: 'Warns you before the workspace reaches a plan limit.',
    icon: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4l2-2Zm4 5h4',
  },
  {
    id: 'exports',
    title: 'Data exports',
    description: 'Downloads workspace records as a CSV file.',
    icon: 'M12 4v11m-5-5 5 5 5-5M5 20h14',
  },
  {
    id: 'audit-log',
    title: 'Audit log',
    description: 'Lists who changed a setting and when.',
    icon: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  },
] as const;

export type AddOnId = (typeof addOns)[number]['id'];

// Selections stay in pick order, so the last entry is the most recent one.
export function pickAddOn(
  selected: readonly AddOnId[],
  id: AddOnId,
  mode: SelectionMode,
): readonly AddOnId[] {
  if (mode === 'single') return [id];
  return selected.includes(id) ? selected.filter((value) => value !== id) : [...selected, id];
}

export function selectionForMode(
  selected: readonly AddOnId[],
  mode: SelectionMode,
): readonly AddOnId[] {
  return mode === 'single' ? selected.slice(-1) : selected;
}
