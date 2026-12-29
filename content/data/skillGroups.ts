import type { SkillGroup } from '@/lib/content/types';

export const skillGroups = [
  {
    key: 'approved-skills',
    title: '[TODO: approved skill group title]',
    order: 1,
    skills: [
      {
        name: '[TODO: approved skill]',
        description: '[TODO: approved short skill description]',
      },
    ],
  },
] satisfies readonly SkillGroup[];
