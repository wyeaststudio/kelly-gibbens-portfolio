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
  contactEmail: 'gibbenskd@gmail.com',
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
    title: 'Filter a list of users',
    eyebrow: '',
    shortSummary: 'Search users by name and filter by role or online status.',
    interactionPrompt: 'Search by name, then add role or online status filters.',
    tags: ['Filtering', 'Keyboard'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['Name search and selected filters need to work together.'],
      decisions: ['Match any selection within a filter group and combine the role and status groups.'],
      tradeoffs: ['The small, local dataset does not demonstrate server-side filtering or large result sets.'],
    },
    accessibilityNotes: ['Use the arrow keys and Enter to choose filters; Escape closes the list.'],
    componentKey: 'combobox',
  },
  {
    slug: 'state-machine',
    category: 'systems',
    order: 2,
    title: 'Save states and recovery',
    eyebrow: '',
    shortSummary: 'A simulated save with immediate, delayed, and error responses.',
    interactionPrompt: 'Choose a response, then run the save simulation.',
    tags: ['Feedback', 'Interaction'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['A pending save must not start a second simulation.'],
      decisions: ['Keep status messages separate from the button animation.'],
      tradeoffs: ['The response is simulated; no request is sent and no data is saved.'],
    },
    accessibilityNotes: ['Status changes use a live region, and reduced motion removes the press animation.'],
    componentKey: 'state-machine',
  },
  {
    slug: 'stepper',
    category: 'interaction',
    order: 3,
    title: 'Guided account setup',
    eyebrow: '',
    shortSummary: 'A sample account setup with validation, review, and retry.',
    interactionPrompt: 'Complete each step, review your answers, then submit the simulation.',
    tags: ['Forms', 'Validation'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['Required fields must be valid before moving forward.'],
      decisions: ['Return focus to the step heading after navigation or to the field that needs attention.'],
      tradeoffs: ['The submission is simulated; the form does not create an account.'],
    },
    accessibilityNotes: ['Step controls support arrow keys; form fields keep their normal keyboard behavior.'],
    componentKey: 'stepper',
  },
  {
    slug: 'token-inspector',
    category: 'systems',
    order: 4,
    title: 'Theme tokens and text contrast',
    eyebrow: '',
    shortSummary: 'Preview light and dark colors, check text contrast, and copy token names.',
    interactionPrompt: 'Switch the preview between light and dark, or copy a token name.',
    tags: ['Color', 'Design tokens'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['The preview must not change the site-wide theme.'],
      decisions: ['Read the preview colors from the theme variables before calculating contrast.'],
      tradeoffs: ['The contrast check covers foreground on background, not every color combination.'],
    },
    accessibilityNotes: ['Copy and contrast feedback use live regions; token names can be selected if copying fails.'],
    componentKey: 'token-inspector',
  },
  {
    slug: 'density-switcher',
    category: 'interaction',
    order: 5,
    title: 'Record density',
    eyebrow: '',
    shortSummary: 'Compare compact, default, and comfortable layouts for a sample candidate.',
    interactionPrompt: 'Switch between compact, default, and comfortable.',
    tags: ['Layout', 'Density'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['Changing density should not move the surrounding card.'],
      decisions: ['Reserve space for all three versions of the record.'],
      tradeoffs: ['The reserved space stays in place even when the compact record needs less room.'],
    },
    accessibilityNotes: ['Native radio controls support keyboard selection; only the chosen record is exposed.'],
    componentKey: 'density-switcher',
  },
  {
    slug: 'scroll-data-overlay',
    category: 'interaction',
    order: 6,
    title: 'Sticky campaign card',
    eyebrow: '',
    shortSummary: 'A sample campaign card collapses as you scroll through a feed.',
    interactionPrompt: 'Scroll the feed or use the campaign control to collapse the card.',
    tags: ['Scrolling', 'Interaction'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['The overlay must not move the feed or hide a focused link when it changes.'],
      decisions: ['Watch a sentinel at the top of the feed and keep a manual toggle available.'],
      tradeoffs: ['Without IntersectionObserver, the card only changes through the manual control.'],
    },
    accessibilityNotes: ['The feed can be scrolled with a keyboard; automatic collapse waits while its link has focus.'],
    componentKey: 'scroll-data-overlay',
  },
] satisfies readonly PatternMetadata[];

export const patternKeyboardShortcuts = {
  combobox: [
    { keys: 'Up / Down', action: 'Move through the filter options.' },
    { keys: 'Enter', action: 'Select or remove the highlighted filter.' },
    { keys: 'Escape', action: 'Close the filter list without clearing the search.' },
  ],
  'state-machine': [
    { keys: 'Arrow keys', action: 'Choose a simulated response in the radio group.' },
    { keys: 'Enter / Space', action: 'Run or retry the simulation.' },
  ],
  stepper: [
    { keys: 'Left / Right', action: 'Move between steps from the step navigation; forward movement requires valid fields.' },
    { keys: 'Enter / Space', action: 'Activate a step or form action.' },
  ],
  'token-inspector': [
    { keys: 'Arrow keys', action: 'Choose a preview theme in the radio group.' },
    { keys: 'Enter / Space', action: 'Copy the selected token name.' },
  ],
  'density-switcher': [
    { keys: 'Arrow keys', action: 'Choose a density in the radio group.' },
    { keys: 'Tab', action: 'Enter or leave the density control.' },
  ],
  'scroll-data-overlay': [
    { keys: 'Arrow keys / Page Up / Page Down', action: 'Scroll when the sample feed has focus.' },
    { keys: 'Enter / Space', action: 'Expand or collapse the campaign with its control.' },
    { keys: 'Enter', action: 'Open the campaign details link.' },
  ],
} satisfies Record<PatternComponentKey, readonly { keys: string; action: string }[]>;
