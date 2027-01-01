export type AvailabilityStatus =
  | 'available'
  | 'limited'
  | 'unavailable'
  | 'not-stated';

export interface SiteSettings {
  title: string;
  description: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSummary: string;
  contactEmail?: string;
  links: readonly {
    label: string;
    url: string;
    placement: 'header' | 'footer';
  }[];
  availability: {
    status: AvailabilityStatus;
    message?: string;
  };
}

export interface SkillGroup {
  key: string;
  title: string;
  order: number;
  skills: readonly { name: string; description?: string }[];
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
  | 'token-inspector'
  | 'density-switcher'
  | 'scroll-data-overlay';

export interface PatternMetadata {
  slug: PatternComponentKey;
  category: 'interaction' | 'systems' | 'architecture';
  order: number;
  title: string;
  eyebrow: string;
  shortSummary: string;
  interactionPrompt: string;
  tags: readonly string[];
  provenance: 'original';
  specAndTradeoffs: {
    constraints: readonly string[];
    decisions: readonly string[];
    tradeoffs: readonly string[];
  };
  accessibilityNotes: readonly string[];
  componentKey: PatternComponentKey;
}

export const siteSettings: SiteSettings = {
  title: 'Kelly Gibbens',
  description:
    'Kelly Gibbens is a Design Engineer and Creative Technologist building thoughtful, accessible digital products.',
  heroEyebrow: '',
  heroTitle: 'Design Engineer & Creative Technologist',
  heroSummary:
    'I design and build digital products, from UX architecture through production front-end code.',
  links: [
    { label: 'indexoblique.studio', url: 'https://indexoblique.studio', placement: 'footer' },
    { label: 'wyeast.studio', url: 'https://wyeast.studio', placement: 'footer' },
  ],
  availability: { status: 'not-stated' },
};

export const skillGroups = [
  {
    key: 'design-systems-prototyping',
    title: 'Design systems & prototyping',
    order: 1,
    skills: [
      { name: 'Design systems and tokens' },
      { name: 'Accessibility' },
      { name: 'AI-assisted prototyping' },
    ],
  },
  {
    key: 'front-end-engineering',
    title: 'Front-end engineering',
    order: 2,
    skills: [
      { name: 'Front-end architecture' },
      { name: 'React' },
      { name: 'TypeScript' },
      { name: 'Next.js' },
    ],
  },
] satisfies readonly SkillGroup[];

export const experience = [
  {
    key: 'wyeast-digital-studio',
    organization: "Wy'east Digital Studio",
    role: 'Founder, Design Engineer & Principal Developer',
    startDate: '2026-06',
    endDate: null,
    order: 1,
    categories: ['Architecture', 'Systems & A11y'],
    summary:
      'Own client products end-to-end across stakeholder discovery, UX architecture, visual design, and production front-end engineering.',
    impact: [
      'Lead stakeholder discovery, UX architecture, visual design, and production Next.js, TypeScript, React, and Tailwind CSS implementation.',
      'Defined multi-brand Figma token systems and led the UX redesign and front-end build for KC Metro Insurance.',
      'Built decoupled web architecture for a regional legal practice and used Figma MCP with AI-assisted prototypes to validate work directly with stakeholders.',
    ],
  },
  {
    key: 'nike',
    organization: 'Nike',
    role: 'Senior Front-End Software Engineer III (Contract)',
    startDate: '2024-03',
    endDate: '2026-05',
    order: 2,
    categories: ['Systems & A11y', 'Interaction & Micro-UX'],
    summary:
      'Built internal marketing tools and high-traffic experimentation interfaces for Nike.',
    impact: [
      "Shipped a Next.js Global Marketing Intake Application integrated with Nike's Design System and internal APIs, reducing campaign setup turnaround by 40%.",
      'Integrated the Nike Design System into a composable React and TypeScript architecture to replace legacy Bluecore tooling; documented Storybook components adopted across 15+ engineering teams.',
      "Delivered configurable South Korea Back-to-School, Breaking4, welcome-back, modal, and in-cart experiences with keyboard and screen-reader accessibility.",
      'Built multi-team WCAG remediation, GitHub CI/CD, unit tests, and Playwright E2E coverage.',
    ],
  },
  {
    key: 'driveway-lithia',
    organization: 'Lithia Motors, Inc. (Driveway.com)',
    role: 'Senior Front-End Software Engineer',
    startDate: '2021-09',
    endDate: '2023-09',
    order: 3,
    categories: ['Interaction & Micro-UX', 'Systems & A11y'],
    summary:
      'Re-architected Cart and Checkout workflows in close partnership with UI/UX design.',
    impact: [
      'Re-architected Cart and Checkout workflows, including in-cart loan pre-approval, serving over 500k monthly users.',
      'Scaled composable React component libraries and led the multi-team Material UI v5 migration and Zustand state architecture.',
      'Replaced targeted Lottie runtime with pure CSS animations, reducing targeted client bundle weight by 120 KB while expanding Playwright accessibility and visual coverage.',
    ],
  },
  {
    key: 'cloubolt',
    organization: 'CloudBolt Software',
    role: 'Front-End Engineer',
    startDate: '2019-10',
    endDate: '2021-08',
    order: 4,
    categories: ['Architecture', 'Systems & A11y'],
    summary:
      'Built onboarding, administration, and data visualization workflows for a Python/Django B2B cloud administration platform.',
    impact: [
      'Co-designed and built a Guided Setup onboarding wizard, customizable admin dashboards, and Vue.js data visualizations.',
      'Refactored legacy jQuery views into modular, REST-connected Vue.js components.',
      'Introduced Jest unit testing and delivered ADA accessibility compliance required for government contracts.',
    ],
  },
] satisfies readonly ExperienceEntry[];

export const earlierExperience = {
  title: 'Earlier Experience (2015–2019)',
  isCompact: true,
  entries: [
    {
      key: 'nwea',
      organization: 'NWEA',
      role: 'Front-End Engineer',
      startDate: '2018-09',
      endDate: '2019-06',
      order: 5,
      categories: ['Architecture', 'Systems & A11y'],
      summary:
        'Built Vue.js UI systems for enterprise educational assessment platforms.',
      impact: [
        'Integrated interactive assessment interfaces with REST APIs and Salesforce backend services.',
      ],
    },
    {
      key: 'vml',
      organization: 'VML',
      role: 'Technology Specialist, Front-End Development',
      startDate: '2017-03',
      endDate: '2018-04',
      order: 6,
      categories: ['Architecture', 'Interaction & Micro-UX'],
      summary:
        'Developed modular Vue.js components inside custom Drupal platforms.',
      impact: [
        'Built front-end work for United Rentals and United Academy.',
      ],
    },
    {
      key: 'red-fuse',
      organization: 'Redfuse Communications',
      role: 'Interactive Web Developer',
      startDate: '2015-08',
      endDate: '2016-10',
      order: 7,
      categories: ['Interaction & Micro-UX'],
      summary:
        'Built and maintained dynamic consumer web experiences.',
      impact: [
        "Built experiences for Hill's Pet Food and Tom's of Maine.",
      ],
    },
  ] satisfies readonly ExperienceEntry[],
} as const;

export const patterns = [
  {
    slug: 'combobox',
    category: 'interaction',
    order: 1,
    title: 'Multi-filter combobox',
    eyebrow: '',
    shortSummary: '[TODO: approved short summary]',
    interactionPrompt: 'Filter a table with multiple selections.',
    tags: ['[TODO: approved tag]'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['[TODO: documented constraint]'],
      decisions: ['[TODO: documented decision]'],
      tradeoffs: ['[TODO: documented tradeoff]'],
    },
    accessibilityNotes: ['[TODO: verified accessibility behavior]'],
    componentKey: 'combobox',
  },
  {
    slug: 'state-machine',
    category: 'systems',
    order: 2,
    title: 'Tactile state machine',
    eyebrow: '',
    shortSummary: '[TODO: approved short summary]',
    interactionPrompt: 'Switch between instant, delayed, and error states.',
    tags: ['[TODO: approved tag]'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['[TODO: documented constraint]'],
      decisions: ['[TODO: documented decision]'],
      tradeoffs: ['[TODO: documented tradeoff]'],
    },
    accessibilityNotes: ['[TODO: verified accessibility behavior]'],
    componentKey: 'state-machine',
  },
  {
    slug: 'stepper',
    category: 'interaction',
    order: 3,
    title: 'Directional stepper',
    eyebrow: '',
    shortSummary: '[TODO: approved short summary]',
    interactionPrompt: 'Move between steps and revisit completed ones.',
    tags: ['[TODO: approved tag]'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['[TODO: documented constraint]'],
      decisions: ['[TODO: documented decision]'],
      tradeoffs: ['[TODO: documented tradeoff]'],
    },
    accessibilityNotes: ['[TODO: verified accessibility behavior]'],
    componentKey: 'stepper',
  },
  {
    slug: 'token-inspector',
    category: 'systems',
    order: 4,
    title: 'Token and contrast inspector',
    eyebrow: '',
    shortSummary: '[TODO: approved short summary]',
    interactionPrompt: 'Compare theme tokens and copy variable names.',
    tags: ['[TODO: approved tag]'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['[TODO: documented constraint]'],
      decisions: ['[TODO: documented decision]'],
      tradeoffs: ['[TODO: documented tradeoff]'],
    },
    accessibilityNotes: ['[TODO: verified accessibility behavior]'],
    componentKey: 'token-inspector',
  },
  {
    slug: 'density-switcher',
    category: 'interaction',
    order: 5,
    title: 'Density switcher',
    eyebrow: '',
    shortSummary: '[TODO: approved short summary]',
    interactionPrompt: 'Switch between compact, default, and comfortable density.',
    tags: ['[TODO: approved tag]'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['[TODO: documented constraint]'],
      decisions: ['[TODO: documented decision]'],
      tradeoffs: ['[TODO: documented tradeoff]'],
    },
    accessibilityNotes: ['[TODO: verified accessibility behavior]'],
    componentKey: 'density-switcher',
  },
  {
    slug: 'scroll-data-overlay',
    category: 'interaction',
    order: 6,
    title: 'Scroll data overlay',
    eyebrow: '',
    shortSummary: '[TODO: approved short summary]',
    interactionPrompt: 'Scroll the data viewport or toggle the action bar.',
    tags: ['[TODO: approved tag]'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['[TODO: documented constraint]'],
      decisions: ['[TODO: documented decision]'],
      tradeoffs: ['[TODO: documented tradeoff]'],
    },
    accessibilityNotes: ['[TODO: verified accessibility behavior]'],
    componentKey: 'scroll-data-overlay',
  },
] satisfies readonly PatternMetadata[];
