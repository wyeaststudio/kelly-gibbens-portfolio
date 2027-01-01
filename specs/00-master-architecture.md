# Master Architecture — `kelly.gibbens.me`

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for
> the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Purpose and positioning

This document is the shared architecture contract for all implementation agents.
The portfolio presents Kelly Gibbens as a **Design Engineer & Creative
Technologist**: a product-focused engineer, with creative-development craft made
visible through real, inspectable interactions.

Represent 10+ years of enterprise front-end experience with Wy'east Digital
Studio, Nike, Lithia Motors (Driveway.com), CloudBolt Software, and a compact
Earlier Experience (2015–2019) group covering NWEA, VML, and Redfuse
Communications. Omit KDG Online. Do not invent role titles, dates, metrics,
client work, or outcomes. Keep `indexoblique.studio` and `wyeast.studio` as
visually quiet footer links only.

## Agent preflight — required on every assignment

Every agent must complete all three checks before changing code:

1. Read `package.json` and `package-lock.json`; record the exact installed
   versions for every technology touched. The manifest ranges are not proof of
   the resolved version.
2. Verify current official documentation for **Next.js App Router**, **Tailwind
   CSS**, server/build-time content loading, and the **View Transitions API**
   against those installed versions. Check the version-specific APIs named by
   the assigned spec; do not rely on memory or deprecated examples.
3. Do not install a third-party dependency unless it is explicitly listed in the
   assigned spec. Stop and ask the operator before adding any unlisted
   dependency or changing a dependency version.

The version snapshot below is informational and can become stale. Re-check it at
task start.

| Package                  | Resolved version observed in this workspace |
| ------------------------ | ------------------------------------------- |
| `next`                   | `16.5.3`                                    |
| `react`, `react-dom`     | `19.3.1`                                    |
| `tailwindcss`            | `4.3.3`                                     |
| `@tailwindcss/turbopack` | `4.3.3`                                     |
| `typescript`             | `5.9.3`                                     |

Playwright and axe are **not currently installed**. Never infer that a
dependency exists because a later spec mentions it as an approved candidate.

## Site map

| Route              | Responsibility                                                                                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                | One-page portfolio: telemetry HUD and CMYK hero; six interactive B2B patterns in a responsive Bento grid; filterable career timeline; three-column competency matrix; minimal footer. |
| `/patterns/[slug]` | Full-screen pattern teardown: live stage, toolbar, typed pattern metadata and teardown copy, “Spec & Trade-Offs” card, keyboard/accessibility shortcut table, and return link.              |

### Page-level invariants

- The Bento grid contains the multi-filter combobox, tactile state machine,
  directional stepper, token and contrast inspector, density switcher, and
  scroll data overlay. Each card links to its matching `/patterns/[slug]`
  teardown.
- App Router only; use `app/` routes and Route Handlers. Do not create Pages
  Router files.
- Use one page-level `<h1>`, semantic landmarks, a skip link to the main
  content, visible focus, and responsive layouts at the breakpoints in
  `specs.md`.
- Provide the global System / Light / Dark selector in the site header. System
  follows `prefers-color-scheme`; an explicit choice lasts only for the current
  browser session.
- Use native fragment links for in-page section navigation. Smooth scrolling is
  optional motion and must become immediate when reduced motion is requested;
  never hijack native scrolling.
- Use eyebrow/overline text sparingly; include it only when it adds useful
  context not already carried by the heading. Never use it as a default
  decorative preface above every section.
- Use Server Components by default. Client Components are limited to
  browser-dependent or interactive leaves.
- Typed exports in `content/data/portfolio.ts` are the direct source of truth for site
  settings, skills, experience, and pattern metadata.
  Server Components import the module directly; long-form teardown narratives
  live in `content/patterns/*.md` and are loaded at build time. There is no
  CMS, remote content fetch, ISR invalidation, or webhook dependency.
- Interactive sandboxes and their data/state logic remain under `components/`.
- The typed `experience` and `siteSettings` data are shared by the on-screen
  timeline and the print-resume view.

## Folder structure

Follow the existing workspace where it differs from the original recommendation
in `specs.md`. Current foundations include `app/layout.tsx`, `app/page.tsx`,
`styles/globals.css`, and `styles/print.css`.

```text
app/
  template.tsx
  patterns/[slug]/page.tsx
  layout.tsx
  page.tsx
components/
  bento/
    TokenInspector.tsx
    DensitySwitcher.tsx
    ScrollDataOverlay.tsx
  experience/ExperienceTimeline.tsx
  experience/SkillMatrix.tsx
  hero/TelemetryHud.tsx
  hero/CmykPlates.tsx
  patterns/BentoCard.tsx
  patterns/MultiFilterCombobox.tsx
  patterns/TactileStateMachine.tsx
  patterns/DirectionalStepper.tsx
content/
  data/portfolio.ts
  patterns/
    combobox.md
    state-machine.md
    stepper.md
    token-inspector.md
    density-switcher.md
    scroll-data-overlay.md
lib/
  validatePortfolio.ts
public/
  Kelly_Gibbens_Resume.pdf
styles/
  globals.css
  print.css
specs/
  00-master-architecture.md
  01-docs-and-standards.md
  02-agent-hybrid-content.md
  03-agent-figma-ui-tokens.md
  04-agent-hero-components.md
  05-agent-bento-sandboxes.md
  06-agent-qa-accessibility.md
```

The structured TypeScript contracts and Markdown pairing rules are defined in
[`02 — Hybrid Content Data`](./02-agent-hybrid-content.md). TypeScript must
reject invalid component registry keys; build-time validation must fail on
missing or duplicate slugs, missing/orphaned Markdown bodies, and mismatched
metadata/body keys. The current content registry and `02` still describe the
former AI review pattern; coordinate their migration to the six-cell lineup
with the content owner before integrating the new routes. Resolve any other root-spec/current-code mismatch by asking
the operator rather than overwriting existing work.

## Global non-negotiable constraints

### Design authorship and implementation

- AI slop is not acceptable in voice or design. Each visual choice needs a clear
  role in hierarchy, identity, accessibility, or interaction; remove decoration
  that only fills space.
- Prefer clear component, data, and state ownership; descriptive names; explicit
  types; and straightforward control flow. Choose the smallest architecture that
  fits the verified requirement, not a clever or speculative abstraction.
- Keep user-facing claims tied to verified facts and actual behavior. See
  [07 — Voice & Tone](./07-voice-and-tone.md) for the copy rules.

### Human-in-the-loop decisions

- Agents may implement decisions already settled by these specs. If an important
  product, visual, interaction, content, architecture, or scope decision is
  missing or conflicting, stop and ask the operator instead of guessing.
- When asking, summarize the known facts and the unresolved choice. Offer a
  recommendation and trade-offs when helpful, but wait for the human decision
  before implementing that direction.

### Runtime and performance

- Target Lighthouse **100/100** in Performance, Accessibility, Best Practices,
  and SEO; record actual runs and do not represent the target as an already
  achieved score.
- React Server Components by default. Add `'use client'` only at an
  interactive/browser API leaf. Keep client modules out of static sections and
  page shells.
- No Framer Motion or other heavy animation libraries. Use CSS and native
  browser APIs, with `transform`/`opacity` for animation or Newer Experimental
  CSS when available on Safari, Chrome, and FireFox.
- Never call React state setters in `pointermove`, `scroll`, or animation-frame
  loops. Coalesce work with `requestAnimationFrame`, update DOM refs/CSS custom
  properties directly, throttle diagnostic text, and cancel loops/listeners when
  hidden or unmounted.
- No animation is required to understand content or complete an action. Respect
  `prefers-reduced-motion`.

### Browser compatibility and progressive enhancement

- Use current CSS and JavaScript capabilities when useful; do not avoid a modern
  feature solely because some browsers lack support. Verify support for the
  target browser matrix in
  [01 — Docs and Standards](./01-docs-and-standards.md).
- A feature with partial support is an enhancement, not a dependency for core
  content, navigation, accessibility, or task completion. Provide a tested,
  usable fallback for each target browser that lacks it.
- Use feature detection and standards-based fallbacks, not user-agent sniffing.
  Ask before adopting a feature whose fallback would change essential behavior
  or require an unapproved polyfill.

### Accessibility — top-level requirement

Accessibility is a first-order product and release requirement, not a final
polish pass. Design, implementation, and review must preserve access to core
content and tasks; visual treatment, animation, and search features cannot
override it.

- Meet WCAG 2.1 AA; provide keyboard parity, visible `:focus-visible`,
  descriptive names, meaningful `aria-live="polite"` messages, and 200%/400%
  zoom reflow.
- Light and Dark colors, type, spacing, border, and focus tokens come from the
  selected Figma Design System and are mapped through semantic custom properties
  and Tailwind v4 theme variables.
- Do not invent Figma tokens. If the relevant file/frame/library is unavailable,
  stop and ask for it; do not claim a visual match.
- Keep native links and browser navigation as the fallback for View Transitions
  and unsupported APIs.

### Content and security

- Do not add unverified career facts or place either secondary website outside
  the footer.
- Validate required typed metadata and unique slugs at build time.

## Specification index

- [01 — Docs and standards](./01-docs-and-standards.md): required research,
  installed versions, API guardrails, and official references.
- [02 — Hybrid content data](./02-agent-hybrid-content.md): typed local records,
  static loading, and fail-fast validation.
- [03 — Figma UI tokens agent](./03-agent-figma-ui-tokens.md): token extraction,
  Tailwind mapping, global styling, focus, and print.
- [04 — Hero components agent](./04-agent-hero-components.md): live telemetry
  and pointer-driven CMYK plates.
- [05 — Bento sandboxes agent](./05-agent-bento-sandboxes.md): cards, six
  demos, keyboard behavior, and transition-name contract.
- [06 — QA/accessibility agent](./06-agent-qa-accessibility.md): functional,
  assistive-tech, print, motion, and Lighthouse verification.
- [Operator guide](./README.md): phase-to-spec mapping and reusable handoff.

## Execution order

1. **Standards gate:** read this file and `01-docs-and-standards.md`; verify
   versions and docs before assigning any implementation.
2. **Foundation alignment:** run `02` (hybrid content contract) and `03` (Figma
   tokens) independently. Resolve data and token contracts before visual
   implementation.
3. **Theme control:** implement the global System / Light / Dark selector after
   the semantic Light/Dark tokens are mapped.
4. **Hero:** implement `04` after tokens are confirmed.
5. **Bento patterns:** implement `05` after the visual foundation is stable. The
   Bento agent must coordinate the shared-element name with the teardown route.
6. **Copy and voice:** apply `07` to user-facing copy using verified source
   material; do not add unsupported claims.
7. **Route/content integration:** the lead engineer integrates
   `/patterns/[slug]`, dynamic metadata, the Bento-to-stage transition, the
   career timeline, skills, and footer from validated TypeScript data in
   `content/data/portfolio.ts`. Use this master file, `specs.md`, and the relevant scope
   specs; do not expand the agents’ strict scopes.
8. **Release audit:** run `06` against the integrated production build. Fix or
   explicitly report blockers before release.

No phase is complete solely because code was generated. Require build/type
checks and the relevant acceptance criteria before moving on.
