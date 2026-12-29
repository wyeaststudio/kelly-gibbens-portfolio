import type { ExperienceEntry } from '@/lib/content/types';

export const experience = [
  {
    key: 'wyeast-digital-studio',
    organization: "Wy'east Digital Studio",
    role: 'Founder, Developer & Designer',
    startDate: '2026-06',
    endDate: null,
    order: 1,
    categories: ['Architecture', 'Systems & A11y'],
    summary:
      'Own client products end-to-end across stakeholder discovery, UX architecture, visual design, and production front-end engineering.',
    impact: [
      'Led the end-to-end UX redesign and front-end build for KC Metro Insurance and a decoupled digital modernization for a regional legal practice.',
      'Defined reusable Figma design tokens for typography, color, and spacing.',
      'Architected headless web applications with Sanity.io CMS and Node.js tooling on Vercel.',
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
      'Designed and shipped internal marketing intake and experimentation interfaces for Nike.',
    impact: [
      "Built an internal Next.js Global Marketing Intake Application integrated with Nike's Design System and internal APIs.",
      'Integrated the Nike Design System into a composable React and TypeScript architecture and documented Storybook component libraries.',
      'Engineered configurable promotional UI components and drove WCAG accessibility remediation across shared primitives and modals.',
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
      'Re-architected complex Cart and Checkout workflows in close collaboration with UI/UX design.',
    impact: [
      'Designed an in-cart loan pre-approval experience within the multi-step transaction workflow.',
      'Designed and scaled composable React component libraries and led the Material UI v5 migration.',
      'Replaced targeted Lottie runtime animations with pure CSS animations and expanded automated accessibility and visual coverage.',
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
] satisfies readonly ExperienceEntry[];
