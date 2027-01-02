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
  | 'select-cards'
  | 'stepper'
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
    shortSummary: 'Search, filter, and sort a list of users.',
    interactionPrompt: 'Search by name, add role or status filters, or sort a column.',
    tags: ['Filtering', 'Keyboard'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: [
        'Search, filters, and sorting have to work together. Clearing filters leaves the sort alone.',
        'A filtered-out row can still be fading, but it can’t be clicked, focused, or read by a screen reader.',
      ],
      decisions: [
        'Filters match any selection within a group. Role and status then narrow each other.',
        'A column header goes ascending, descending, then back to the original order.',
        'Rows stay in the page when filtered out, so they can fade both ways.',
        'CSS handles the fades and the browser’s Web Animations API slides sorted rows. There’s no animation library.',
      ],
      tradeoffs: [
        'A fading row holds its space until it’s gone, then the rows below jump up.',
        'Easing row density animates padding, so the table lays out again on each frame.',
        'Keeping every row in the page is fine for eight sample users. It isn’t a plan for thousands.',
        'You can sort one column at a time.',
        'Everything runs locally, so this doesn’t show server-side filtering or sorting.',
      ],
    },
    accessibilityNotes: [
      'Use the arrow keys and Enter to choose filters; Escape closes the list.',
      'Column headers are buttons. The current sort is set on the column and announced with the user count.',
      'With reduced motion on, rows filter, sort, and change density without animating.',
    ],
    componentKey: 'combobox',
  },
  {
    slug: 'select-cards',
    category: 'systems',
    order: 2,
    title: 'Select cards',
    eyebrow: '',
    shortSummary: 'Pick one add-on or several, with full or condensed cards.',
    interactionPrompt: 'Choose a selection mode and card size, then pick your add-ons.',
    tags: ['Selection', 'Forms'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: [
        'Single and multiple selection have to share one set of cards.',
        'The whole card is the target, and it still has to behave like a form control.',
      ],
      decisions: [
        'Each card wraps a native radio or checkbox, with its own Tab stop and Enter added to pick it.',
        'Switching from multiple to single keeps your most recent pick.',
        'Condensed cards keep the control and title. Full cards add an icon and description.',
        'Selection draws an outline in the accent color instead of filling the card.',
        'The radio or checkbox updates right away. The outline catches up over 0.4 seconds.',
      ],
      tradeoffs: [
        'Going to single drops the other picks. Switching back doesn’t restore them.',
        'A native radio group is one Tab stop with arrow keys. Here, every card is a stop, so tabbing past takes longer.',
        'Condensed cards hide the description, so the title has to carry the choice.',
        'Opening and closing cards animates layout, which costs more than a transform.',
        'An outline is quieter than a filled card, so the checked control still has work to do.',
        'Tracing the outline repaints the card edge while it runs. A fade would be cheaper.',
        'The add-ons are made up, and nothing is saved.',
      ],
    },
    accessibilityNotes: [
      'Single mode uses radio buttons and multiple mode uses checkboxes. The selected state doesn’t rely on color alone.',
      'Keyboard focus gets its own ring outside the card, separate from the selection outline.',
      'With reduced motion on, cards change size and selection without animating.',
    ],
    componentKey: 'select-cards',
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
      decisions: [
        'Return focus to the step heading after navigation or to the field that needs attention.',
        'Fade the steps you haven’t reached instead of labeling them Current or Upcoming.',
        'Mark an invalid field with a red border, a message, and a short shake.',
        'Use a lighter red for error text in dark mode, where the original was too faint to read comfortably.',
        'Put the spinner inside Submit and report the result in a message that clears after five seconds.',
      ],
      tradeoffs: [
        'Faded steps are quieter, and harder to read until you reach them.',
        'The failure instructions leave with the message. Only the Retry submission label stays on screen.',
        'Dark mode needs its own error text color alongside the border color.',
        'The submission is simulated; the form does not create an account.',
      ],
    },
    accessibilityNotes: [
      'Step controls support arrow keys; form fields keep their normal keyboard behavior.',
      'Screen readers get the current step and the submission result without relying on the fade or the corner message.',
      'With reduced motion on, fields don’t shake and buttons don’t move. The spinner and corner message hold still.',
    ],
    componentKey: 'stepper',
  },
  {
    slug: 'scroll-data-overlay',
    category: 'interaction',
    order: 4,
    title: 'Sticky campaign card',
    eyebrow: '',
    shortSummary: 'A sample campaign card collapses as you scroll through a feed.',
    interactionPrompt: 'Scroll the feed or select the card to collapse it. The X dismisses it.',
    tags: ['Scrolling', 'Interaction'],
    provenance: 'original',
    specAndTradeoffs: {
      constraints: ['The card must not move the feed rows or hide a focused control when it changes.'],
      decisions: [
        'Watch a marker at the top of the feed to collapse and expand the card.',
        'Make the whole card the toggle and drop the separate collapse button.',
        'Shrink the card into a + circle over 250ms.',
        'Keep the card inside the feed as a sticky element, so scrolling works over it.',
        'Add an X that fades the card out.',
        'Press the card in while it’s held and spin the X on dismissal.',
      ],
      tradeoffs: [
        'A dismissed card only returns after Reset demo or a reload. The home page preview has no reset button.',
        'The card text can’t be selected with a pointer because clicks go to the toggle.',
        'Without IntersectionObserver, the card only changes when you select it.',
      ],
    },
    accessibilityNotes: [
      'The feed, card, link, and X all work from a keyboard.',
      'Automatic collapse waits while focus is on the link or the X.',
      'Dismissing the card moves focus to the feed and announces that it’s gone.',
      'With reduced motion on, the card changes without shrinking, pressing, or spinning.',
    ],
    componentKey: 'scroll-data-overlay',
  },
] satisfies readonly PatternMetadata[];

export const patternKeyboardShortcuts = {
  combobox: [
    { keys: 'Up / Down', action: 'Move through the filter options.' },
    { keys: 'Enter', action: 'Select or remove the highlighted filter.' },
    { keys: 'Escape', action: 'Close the filter list without clearing the search.' },
    { keys: 'Enter / Space', action: 'Change the sort when a column header has focus.' },
  ],
  'select-cards': [
    { keys: 'Tab / Shift + Tab', action: 'Move between the toggle groups and from card to card.' },
    { keys: 'Enter / Space', action: 'Pick the focused card. In multiple mode, press again to remove it.' },
    { keys: 'Arrow keys', action: 'Change the selection mode or card size when a toggle has focus.' },
  ],
  stepper: [
    { keys: 'Left / Right', action: 'Move between steps from the step navigation; forward movement requires valid fields.' },
    { keys: 'Enter / Space', action: 'Activate a step or form action.' },
  ],
  'scroll-data-overlay': [
    { keys: 'Arrow keys / Page Up / Page Down', action: 'Scroll when the sample feed has focus.' },
    { keys: 'Tab / Shift + Tab', action: 'Move between the card, its link, and the dismiss button.' },
    { keys: 'Enter / Space', action: 'Collapse or expand the card, or dismiss it with the X.' },
    { keys: 'Enter', action: 'Open the campaign details link.' },
  ],
} satisfies Record<PatternComponentKey, readonly { keys: string; action: string }[]>;
