# Kelly Gibbens — Portfolio Site Specification

> **Project Constitution:** All agents must follow the repository
> [AGENTS.md](AGENTS.md) for the boutique, zero-AI-slop, documentation-first,
> and scope mandates.

**Site:** `kelly.gibbens.me` **Positioning:** Design Engineer & Creative
Technologist **Primary audience:** Hiring teams for high-density B2B SaaS
product-design engineering roles, and creative-development peers and prospective
collaborators.

## Product goals

- Make accessibility a first-order requirement: meet WCAG 2.1 AA and preserve
  semantic, keyboard, screen-reader, zoom, contrast, and reduced-motion access
  from design through release. Do not defer it to final QA or trade it for
  visual polish.
- Lead with credible, enterprise-scale product engineering experience while
  making interaction craft easy to explore.
- Demonstrate how thoughtful UX and performance improve dense B2B workflows.
- Keep the portfolio itself fast, legible, keyboard-operable, and inspectable in
  the public Next.js codebase.
- Treat Sanity as a content source, not a runtime for interactive component
  logic.
- Support SEO, GEO, and AEO with accurate metadata, crawlable semantic content,
  and verified structured data. Follow
  [`specs/10-seo-and-og-cards.md`](specs/10-seo-and-og-cards.md); do not promise
  rankings, citations, or answer-engine inclusion.

### Experience to represent

Present 10+ years of front-end enterprise experience and the organizations Nike,
Driveway.com, CloudBolt Software, NWEA, VML, and Redfuse. Confirm titles, dates,
role descriptions, and approved project details before publishing; do not imply
an employment relationship, outcome, or metric that has not been verified.

`indexoblique.studio` (creative coding lab) and `wyeast.studio` (solo freelance
consultancy) are secondary destinations. Link to them only in the footer, with
restrained visual emphasis.

## 1. Architecture & route map

### Routes

| Route              | Purpose                                                                                                                                               |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                | Single-page portfolio: telemetry HUD and CMYK hero, an About section, 2×2 playable B2B Bento Grid, filterable career timeline, competencies matrix, and minimal footer. |
| `/patterns/[slug]` | Full-screen teardown of one pattern, including a live interactive stage and implementation/design rationale.                                          |
| `/api/revalidate`  | POST-only Sanity webhook endpoint that validates a shared secret and revalidates affected content through Next.js ISR.                                |

Use the App Router. Prefer React Server Components for page shells, content
fetching, and static display. Add `'use client'` only to the smallest
interactive leaves that need browser APIs, local state, event handlers, or focus
management. Keep interactive logic in version-controlled Next.js components;
Sanity holds copy and metadata only.

### Home page composition

1. Skip-to-content link and site header/identity.
2. Telemetry HUD and CMYK Hero.
3. About section.
4. 2×2 Playable B2B Bento Grid.
5. Filterable Career Pedigree Timeline.
6. Three-column Core Competencies Matrix.
7. Minimal footer with quiet secondary links.

The page is a single scrolling document with one descriptive `<h1>`. Use
semantic landmarks and a predictable heading hierarchy. Bento cards may navigate
to `/patterns/[slug]`; provide a normal link/navigation fallback if View
Transitions are unavailable or disabled.

### Responsive breakpoints

Use Tailwind's default breakpoints:

| Range            | Layout intent                                                                                                |
| ---------------- | ------------------------------------------------------------------------------------------------------------ |
| `base` `< 640px` | Single-column content, stacked hero and controls, compact telemetry that wraps without horizontal scrolling. |
| `sm` `≥ 640px`   | Transitional widths; preserve readable measure and allow controls to wrap.                                   |
| `md` `≥ 768px`   | Bento grid becomes two columns; timeline and competency layouts gain space.                                  |
| `lg` `≥ 1024px`  | Desktop composition; full HUD, two-column teardown content, and persistent side card where space allows.     |
| `xl` `≥ 1280px`  | Wider page canvas with a capped content width and more generous gutters.                                     |

Do not use breakpoint alone as a proxy for input type or capability. Support
touch, mouse, keyboard, zoom, and narrow viewport layouts.

### Navigation transitions

Assign a stable `view-transition-name` to a Bento card and its corresponding
teardown-stage element. Start same-origin navigations with the native View
Transitions API when supported; provide a non-animated navigation fallback.
Respect `prefers-reduced-motion: reduce` by disabling nonessential transition
effects. Do not make navigation or content visibility depend on the animation
completing.

For in-page section navigation, use native fragment links with smooth scrolling
when the user has not requested reduced motion. Make the destination heading
visible below any sticky header. Keep browser history, keyboard operation, and
the skip link functional. Do not intercept wheel, touch, or keyboard scrolling,
trap scroll, or add scroll-linked motion. Under `prefers-reduced-motion: reduce`,
move to the destination immediately.

## 2. Component specifications

### Hero

#### `TelemetryHud.tsx`

- Render a compact, tabular monospace status bar with **Viewport**,
  **Breakpoint**, **Color Gamut**, **DPR**, and **FPS**.
- Read viewport size and device pixel ratio in the browser; derive breakpoint
  from the same breakpoint definitions used by CSS.
- Detect `Display-P3` capability with a feature query (for example,
  `CSS.supports('color', 'color(display-p3 1 0 0)')`) and report it as
  supported/unsupported rather than implying the display is currently rendering
  all colors in that gamut.
- FPS is diagnostic decoration, not essential information. Measure with
  `requestAnimationFrame` only while visible, avoid a React render per frame,
  and throttle displayed updates. Pause when offscreen or the document is
  hidden. Use a neutral placeholder until a measurement is available.
- Make the status understandable without color alone; expose concise labels to
  assistive technology and avoid announcing rapidly changing values through a
  live region.
- Keep the HUD visually quiet and ensure it wraps or simplifies on mobile
  without clipping.

#### `CmykPlates.tsx`

- Compose four independent Cyan, Magenta, Yellow, and Key/Black plates. Isolate
  the composition with `isolation: isolate` and use `mix-blend-mode: multiply`
  for the intended overlapping print effect.
- On pointer-capable devices, map `pointermove` within the hero to bounded,
  parabolic `translate3d` offsets on each plate. Schedule DOM/style writes with
  `requestAnimationFrame`; do not update React state in the pointer loop.
- On pointer leave, return plates to rest with a restrained elastic CSS settle.
  Use GPU-composited `transform`/`opacity` only for animation; avoid
  layout-affecting properties.
- Disable or substantially simplify pointer parallax for coarse pointers and
  reduced-motion users. Hero text must remain readable in both color schemes and
  at high zoom.
- Use a static layered composition as the baseline so the hero works without
  JavaScript.

### About

- Place a concise, text-led About section immediately after the Hero and before
  the Bento Grid.
- Use the approved resume-derived copy in
  [`specs/07-voice-and-tone.md`](./specs/07-voice-and-tone.md); do not add
  unsupported claims or reproduce the full skills inventory here.
- Use a semantic section with a descriptive heading. Keep it readable at narrow
  widths and 200%/400% zoom.
- Keep the section static and Server-rendered. Do not add a portrait, metrics,
  employer logos, or interactive behavior without approved source material and
  a defined need.

### 2×2 Playable B2B Bento Grid

Use four clearly labeled, independently operable examples. Each cell should
include a short statement of the problem it demonstrates and a link to its full
teardown. Controls must have visible focus, accessible names, and usable touch
targets.

#### Cell 1 — `MultiFilterCombobox`

- Present a dense mock data table with instant filtering across realistic
  fields.
- Support multi-select filters shown as removable pills, and a **Comfortable /
  Compact** density toggle.
- Implement combobox/listbox semantics using an established accessible pattern:
  text entry, announced result count, highlighted option, selected state, and
  clear/remove controls.
- Keyboard behavior: `ArrowUp`/`ArrowDown` navigate options; `Enter` or `Space`
  selects; `Escape` closes the popup (and preserves the typed query unless
  explicitly cleared); `Tab` follows normal document order.
- Keep filtering local and deterministic. The example must still communicate its
  table data and current filters to screen readers.

#### Cell 2 — `TactileStateMachine`

- Provide an interactive button/card that demonstrates pending, success, and
  failure states with a subtle spring-press response.
- Latency selector: **Instant**, **800ms**, **Error**. Make the selected mode
  available as a labeled control.
- Expose the pending state with `aria-busy="true"` on the affected region and a
  concise status message through `aria-live="polite"`. Do not announce every
  visual animation frame.
- Prevent duplicate activation while an operation is pending. Provide a clear
  recovery/retry path for the error state.
- Motion is CSS-only, transform/opacity-based, and disabled or reduced under
  `prefers-reduced-motion`.

#### Cell 3 — `DirectionalStepper`

- Provide **Back** and **Next** actions, clickable completed nodes, a progress
  rail animated with `scaleX`, and an SVG checkmark state animation.
- Support `ArrowLeft`/`ArrowRight` when focus is within the stepper, without
  hijacking those keys elsewhere. Keep `Tab` navigation predictable.
- Completed nodes can be revisited; distinguish current, completed, and upcoming
  states using text/semantics as well as visuals.
- On step change, move focus to an appropriate step heading or announce the new
  step without unexpectedly moving focus away from the controls. Document and
  test the chosen focus behavior.
- Honor reduced motion; the progress state must be correct even when animation
  is removed.

#### Cell 4 — `ScrollDataOverlay`

- Show a scrollable, semantically marked-up mini data table with a contextual
  action bar.
- Use an `IntersectionObserver` sentinel to detect the relevant scroll position
  and collapse the action bar without reserving then removing layout space. The
  compact/sticky behavior must not introduce cumulative layout shift.
- Provide equivalent controls when `IntersectionObserver` is unavailable, and do
  not make essential table actions depend on observer callbacks.
- Label the scroll region and ensure keyboard users can reach and scroll it.
  Avoid nested scroll traps.

### Full-screen teardown template — `/patterns/[slug]`

- Start with a full-screen live stage for the selected pattern and a visible
  controls toolbar (reset, density/latency or other relevant demo options).
- Follow with a two-column reading layout: **65% Portable Text/code blocks** and
  **35% sticky “Spec & Trade-Offs” card** at desktop sizes. Stack columns at
  narrower widths; the sticky card must not obscure content or focus.
- Include a keyboard and accessibility shortcuts table that documents actual
  behavior, not aspirational behavior.
- Render Portable Text and code blocks from validated Sanity content. Treat
  authored content as data; never execute code supplied by CMS content.
- Include a clear route title, return-to-home link, descriptive metadata, and a
  useful not-found state for an unknown slug.
- Preserve the Bento-to-stage View Transition when supported, with standard
  navigation as fallback.

### Experience, competencies, and footer

#### Career Pedigree Timeline

- Show the verified experience and organizations listed in the product goals
  with role, dates, and concise impact/discipline copy from Sanity.
- Provide filter pills: **All**, **Interaction & Micro-UX**, **Systems & A11y**,
  **Architecture**. Selected state must be programmatically exposed, keyboard
  operable, and understandable without color.
- Keep a useful chronological/default view when filtering is unused; announce
  result changes politely without moving focus.
- Include a **Download PDF** trigger that opens the browser print dialog. The
  printable output is generated from the same Sanity experience data.

#### Core Competencies Matrix

- Render a three-column skills matrix from `skillGroup` content. Collapse
  responsively to one column on small screens.
- Keep labels and descriptions available to assistive technology. Do not use
  visual meters or percentages as unsupported claims of proficiency.

#### Minimal Footer

- Keep primary contact/site information clear and the two secondary links
  visually subordinate.
- Link to `indexoblique.studio` (creative coding lab) and `wyeast.studio` (solo
  freelance consultancy) here only.
- Provide descriptive link text, visible keyboard focus, and appropriate
  external-link behavior.

### Styling, motion, and accessibility baseline

- Map Tailwind utilities to semantic CSS custom properties (for example,
  `--color-canvas`, `--color-surface`, `--color-text`, `--color-muted`,
  `--color-accent`, and focus-ring tokens). Align actual values, type, spacing,
  and radii with the existing Figma Design System when supplied; do not invent a
  claim that the workspace already contains those tokens.
- Provide a labeled **System / Light / Dark** theme selector in the global site
  header on public routes. Default to **System**, following
  `prefers-color-scheme`; if the OS preference changes while System is selected,
  update the theme. Apply an explicit Light or Dark choice immediately and keep
  it only for the current browser session, including reloads. Return to System
  in a new session; do not save a cross-session preference.
- Keep the selector keyboard-operable, expose its selected value, and preserve
  visible focus, contrast, and forced-colors behavior. Use the smallest
  interactive client leaf; the rest of the site remains server-rendered.
- Check contrast in both Light and Dark themes. Avoid a visible flash when
  restoring a current-session choice.
- Target WCAG 2.1 AA, including text/non-text contrast and visible focus.
  Provide a skip-to-content link, exactly one page-level `<h1>`, semantic
  landmarks, and visible `:focus-visible` rings.
- Ensure full keyboard parity. Use `Tab`, `Enter`/`Space`, `Arrow` keys, and
  `Escape` only as appropriate to the focused widget and document each widget's
  behavior.
- Use `aria-live="polite"` for meaningful asynchronous status/result updates
  only; never for high-frequency telemetry or animation.
- Support `prefers-reduced-motion: reduce` globally and per component. No Framer
  Motion or heavy animation libraries; use CSS transitions, GPU-composited
  `transform`/`opacity`, and the native View Transitions API with graceful
  fallbacks.
- Test at 200% and 400% zoom, with keyboard only, and with a screen reader. Aim
  for WCAG 2.1 AA; automated checks alone do not establish conformance.

### Print engine

- Implement a dedicated `styles/print.css` imported by the application.
- Print a clean, single-page, black-and-white resume using the same Sanity
  experience data as the timeline. Use readable print typography, compact
  verified role/date/description entries, and no decorative backgrounds,
  interactive controls, telemetry, or navigation.
- Use `@media print` to set page margins, hide non-resume UI, preserve text
  contrast, and avoid splitting a role across pages where practical. Confirm the
  output fits one page with realistic content; do not shrink text to an
  unreadable size to force a fit.
- The **Download PDF** control invokes `window.print()` and is labeled so the
  user knows it opens the print/save-to-PDF dialog. Do not claim a PDF file is
  downloaded automatically.

## 3. Sanity.io backend specification

### Content boundary

Sanity stores **copy and metadata only**. All interactive components, state
machines, layout logic, and demo data behavior live in Next.js and remain
inspectable on GitHub. Use draft/preview capabilities only if explicitly
implemented; public pages should consume published, validated content.

### Document schemas

#### `siteSettings` — singleton

- `title` — site name/title.
- `description` — default SEO description.
- `heroEyebrow`, `heroTitle`, `heroSummary` — approved hero copy.
- `contactEmail` — optional public contact address.
- `socialLinks` — explicitly approved public profiles.
- `ogImage` — optional Open Graph image.

Enforce one published `siteSettings` document operationally or expose a
singleton editor entry. Do not put secrets in Sanity.

#### `pattern` — collection

- `title`, `slug` (unique), `summary`.
- `category` — one of Interaction & Micro-UX, Systems & A11y, Architecture.
- `order` — numeric display order.
- `demoKey` — validated identifier mapped to a Next.js-owned component; never a
  module path or executable content.
- `portableText` — authored explanation with safe text, links, and supported
  block types.
- `codeBlocks` — optional language, caption, and code text; render as escaped
  text.
- `specAndTradeoffs` — structured fields for constraints, decisions, trade-offs,
  and outcome.
- `keyboardShortcuts` — structured keys and descriptions reflecting the
  implementation.
- `seoTitle`, `seoDescription` — optional route metadata.
- `publishedAt` — optional publication timestamp.

#### `experience` — collection

- `organization`, `role`, `startDate`, `endDate` (nullable for current roles).
- `summary` and `impactBullets` — verified, approved copy.
- `categories` — one or more supported timeline filters.
- `order` — explicit display/print order.
- Optional organization mark only when rights and usage are approved.

#### `skillGroup` — collection

- `title`, `order`, `skills` (labels and optional short descriptions).
- Optional `category` for grouping. Avoid numeric ratings unless independently
  substantiated and intentionally approved.

### GROQ starter query

```groq
*[_type == "siteSettings"][0]{
  title,
  description,
  heroEyebrow,
  heroTitle,
  heroSummary,
  contactEmail,
  socialLinks,
  ogImage
}
```

```groq
*[_type == "experience"] | order(order asc, startDate desc) {
  organization,
  role,
  startDate,
  endDate,
  summary,
  impactBullets,
  categories
}
```

```groq
*[_type == "pattern" && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  summary,
  category,
  demoKey,
  portableText,
  codeBlocks,
  specAndTradeoffs,
  keyboardShortcuts,
  seoTitle,
  seoDescription
}
```

Use typed query results and validate `demoKey` against a static Next.js
registry. Avoid exposing a Sanity write token to the browser.

### Vercel ISR webhook

- Configure a Vercel environment variable named `SANITY_REVALIDATE_SECRET` and
  configure the matching secret in the Sanity webhook. Keep it out of source
  control, client bundles, logs, and error responses.
- Create `/api/revalidate` as a Next.js App Router Route Handler accepting
  `POST` only. Reject missing/invalid authentication with `401`/`403`, malformed
  JSON with `400`, and unsupported methods with `405`.
- Authenticate using a constant-time comparison where practical. Require HTTPS
  at the deployment boundary and validate webhook payload shape before using it.
- Map the document type and slug to a small allowlist of cache tags (for example
  `site-settings`, `experience`, `patterns`, and a pattern-specific tag). Never
  accept arbitrary tags/paths directly from an untrusted payload.
- Call `revalidateTag` for impacted content (using the cache profile appropriate
  to the installed Next.js version, such as `"max"` where supported). Revalidate
  shared experience/settings tags when relevant and both collection and
  slug-specific tags for a changed pattern.
- Respond with a small success JSON body only after revalidation is requested.
  Return explicit non-success responses on invalid payloads or unexpected
  failures; do not return success-shaped fallbacks.
- In Sanity, trigger the webhook for relevant create/update/delete publish
  events, send only necessary fields, and test the complete publish → webhook →
  updated page flow on a non-production deployment.

Example environment variable names:

```dotenv
SANITY_PROJECT_ID=
SANITY_DATASET=production
SANITY_API_VERSION=2025-02-19
SANITY_REVALIDATE_SECRET=
NEXT_PUBLIC_SITE_URL=https://kelly.gibbens.me
```

Keep secrets server-only (no `NEXT_PUBLIC_` prefix). Add any Sanity read token
only if the chosen dataset/access model requires it; use the least-privileged
token and keep it server-side. Use a stable, supported API version and update it
deliberately.

## 4. Figma Design Prompts (Figma MCP Build)

Use these prompts as starting points. Attach or select the existing Figma Design
System/library before generation, then review generated frames against its
actual variables and components.

### Prompt 1 — Telemetry HUD & CMYK Hero

```text
Design the desktop and mobile hero for Kelly Gibbens, positioned as “Design Engineer & Creative Technologist” for high-density B2B SaaS teams. Use the attached Figma Design System variables and components; do not invent a competing design language. Create a restrained, editorial hero with one clear H1, short supporting copy, and a compact tabular-monospace telemetry HUD showing Viewport, Breakpoint, Color Gamut (Display-P3 capability), DPR, and FPS. Make telemetry secondary and readable, not decorative noise. Build a bold but controlled four-plate Cyan/Magenta/Yellow/Key print-inspired graphic with overlapping multiply-blend layers; keep all headline text high contrast. Show a static resting state plus a subtle pointer-parallax annotation, and a reduced-motion/static variant. Include light and dark color schemes, visible focus styling, mobile wrapping, and annotations for semantic landmarks and WCAG AA contrast. Deliver desktop ≥1280px and mobile <640px frames.
```

Prompt 1 additional requirement: show the shared, labeled **System / Light /
Dark** theme selector in the site header. The default System state follows the
operating-system preference.

### Prompt 2 — About Section

```text
Design a concise, text-led About section for Kelly Gibbens’s portfolio, placed directly after the Hero and before the Bento Grid. Use the existing Figma Design System and the approved copy in specs/07-voice-and-tone.md without rewriting it or adding claims. Establish a clear heading and readable text measure in a restrained editorial layout. Show desktop and mobile behavior, preserve strong contrast and visible focus, and verify reflow at high zoom. Do not add a portrait, metrics, employer logos, decorative cards, or other unsupported content.
```

### Prompt 3 — 2×2 B2B Bento Grid

```text
Design a responsive 2×2 “Playable B2B Patterns” grid for Kelly Gibbens’s portfolio, using the attached Figma Design System. Each card should look like a believable, high-density enterprise product surface, not a generic marketing tile, and should link conceptually to a full pattern teardown. Card 1: a dense mock data table with a multi-filter combobox, removable filter pills, and Comfortable/Compact density toggle. Card 2: a tactile action button/card with Instant, 800ms, and Error latency modes plus pending/success/error states. Card 3: a directional multi-step flow with Back/Next, completed/current/upcoming nodes, and a progress rail. Card 4: a scrollable mini data table with a contextual collapsing action bar. Show responsive desktop two-column and mobile one-column layouts, default/hover/focus/selected/pending/error states, keyboard affordance annotations, strong contrast, and reduced-motion alternatives. Keep all controls labeled and provide adequate touch targets.
```

### Prompt 4 — Full-Screen `/patterns/[slug]` Teardown Route

```text
Design the full-screen pattern teardown template for /patterns/[slug], consistent with the attached Figma Design System and the portfolio’s editorial B2B visual language. At the top, include a clear back link, pattern title/category, and a live interactive demo stage with a compact labeled controls toolbar. Below it, create a desktop two-column reading layout: 65% Portable Text and code examples on the left, 35% sticky “Spec & Trade-Offs” card on the right, including a keyboard and accessibility shortcuts table. Stack these columns on mobile with no obscuring sticky content. Show a link/navigation fallback and annotate the intended native shared-element View Transition between a Bento card and the demo stage; content must remain understandable with motion disabled. Include focus-visible, light/dark, reduced-motion, long-code, narrow viewport, and screen-reader structure annotations. Prioritize readable measure, clear hierarchy, WCAG AA contrast, and practical code legibility.
```

### Prompt 5 — Experience Timeline & Footer

```text
Design the career timeline, three-column competencies matrix, and minimal footer for Kelly Gibbens’s portfolio using the attached Figma Design System. Timeline content represents 10+ years of front-end enterprise experience and organizations Nike, Driveway.com, CloudBolt Software, NWEA, VML, and Redfuse; leave role/date details as clearly editable content placeholders rather than inventing facts. Include keyboard-accessible filter pills: All, Interaction & Micro-UX, Systems & A11y, Architecture, plus a clearly labeled Download PDF / print action. Make the timeline scannable with verified role, organization, dates, and concise impact copy. Create a three-column skills matrix that collapses on narrow screens and uses no unsupported proficiency meters. Keep the footer minimal; show indexoblique.studio (creative coding lab) and wyeast.studio (solo freelance consultancy) only as quiet secondary links there. Include desktop/mobile, empty/filter-result, focus-visible, dark/light, and print-oriented annotations with WCAG AA contrast.
```

## 5. Dev environment & project structure

### Recommended structure

```text
.
├── app/
│   ├── api/
│   │   └── revalidate/
│   │       └── route.ts
│   ├── patterns/
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── experience/
│   │   ├── CareerTimeline.tsx
│   │   └── SkillsMatrix.tsx
│   ├── hero/
│   │   ├── CmykPlates.tsx
│   │   └── TelemetryHud.tsx
│   ├── patterns/
│   │   ├── DirectionalStepper.tsx
│   │   ├── MultiFilterCombobox.tsx
│   │   ├── ScrollDataOverlay.tsx
│   │   └── TactileStateMachine.tsx
│   ├── site/
│   │   ├── Footer.tsx
│   │   └── SkipLink.tsx
│   └── ui/
├── sanity/
│   ├── lib/
│   │   ├── client.ts
│   │   ├── queries.ts
│   │   └── tags.ts
│   ├── schemaTypes/
│   │   ├── experience.ts
│   │   ├── pattern.ts
│   │   ├── siteSettings.ts
│   │   ├── skillGroup.ts
│   │   └── index.ts
│   └── types.ts
├── styles/
│   └── print.css
├── public/
├── .env.example
├── .env.local
└── specs.md
```

This is a recommended organization, not a requirement to create empty folders.
Keep client components at the smallest leaf practical. Keep Sanity queries and
server-only credentials out of client modules.

### Environment

Create `.env.local` for local-only values and commit an `.env.example`
containing names and safe placeholders only. Required baseline:

```dotenv
SANITY_PROJECT_ID=
SANITY_DATASET=production
SANITY_API_VERSION=2025-02-19
SANITY_REVALIDATE_SECRET=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

If a Sanity read token is necessary, use a server-only variable such as
`SANITY_API_READ_TOKEN`; do not expose it with `NEXT_PUBLIC_`. Use the
production site URL in Vercel and local URL for development. Never commit
`.env.local` or actual credentials.

### Recommended VS Code extensions

- **ESLint** — lint feedback in the editor.
- **Prettier – Code formatter** — consistent formatting, aligned with repository
  configuration.
- **Tailwind CSS IntelliSense** — utility completion and class diagnostics.
- **Sanity.io** — optional schema/content authoring support.
- **Playwright Test for VS Code** — optional browser-test discovery and
  execution.

Enable format-on-save only if it matches the repository's formatter
configuration. Avoid overlapping formatters or extension defaults that conflict
with project settings.

### Figma MCP workflow

1. Select the correct Figma file and confirm access to its design-system library
   and variables.
2. Inspect the library's typography, color, spacing, component, and responsive
   conventions before using the four prompts above.
3. Generate one surface at a time; label generated frames as drafts and retain
   the prompt/design context alongside the work in Figma.
4. Review variants for mobile, keyboard focus, reduced motion, light/dark,
   error/empty states, and print before treating designs as
   implementation-ready.
5. Map accepted Figma variables to semantic CSS custom properties and Tailwind
   theme tokens. Do not copy generated one-off styling where a system token
   exists.
6. Compare implementation and frames at agreed viewport sizes; resolve
   differences with design-system alignment rather than arbitrary pixel
   overrides.

### Pre-deploy quality gate

- [ ] `next build` and TypeScript checks pass; lint and formatting checks pass.
- [ ] Production routes render with real published Sanity content and useful
      empty/not-found states.
- [ ] Home page has exactly one `<h1>`, a skip link, semantic landmarks,
      descriptive metadata, and a valid canonical URL.
- [ ] All interactions work using keyboard alone, including combobox, filters,
      density/latency controls, stepper, demo reset, and print.
- [ ] Focus is visible and never obscured; status/result messages use
      `aria-live="polite"` only when useful.
- [ ] Light/dark schemes, WCAG 2.1 AA contrast, 200%/400% zoom, and narrow
      viewport reflow are checked.
- [ ] `prefers-reduced-motion` disables nonessential motion; no interaction
      requires View Transitions or animation support.
- [ ] No client-side React state updates occur on pointer animation frames;
      observer/visibility listeners are cleaned up.
- [ ] Print preview is a readable, single-page black-and-white resume derived
      from the same experience data.
- [ ] The operator completes the owner-led UX walkthrough in
      `specs/06-agent-qa-accessibility.md` on the final release candidate,
      records task outcomes and finding dispositions, and makes the launch
      decision before go-live.
- [ ] Sanity webhook rejects invalid/malformed requests, revalidates only
      allowlisted tags, and updates the deployed page after a publish event.
- [ ] Secret values are absent from source, client bundles, logs, and committed
      environment files.
- [ ] Lighthouse target is **100/100** in Performance, Accessibility, Best
      Practices, and SEO for the agreed test conditions. Treat scores as a
      release target to measure on production-like builds—not a guarantee—and
      fix regressions in the audited page and test environment.
