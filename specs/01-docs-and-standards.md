# Docs and Standards — Required Agent Checklist

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for the boutique, zero-AI-slop, documentation-first, and scope mandates.

This reference is mandatory for every coding and QA agent. Read it with [00 — Master Architecture](./00-master-architecture.md) and the assigned scope spec.

## Preflight: complete before writing code

- [ ] Read `package.json` **and** `package-lock.json`; use resolved versions, not semver ranges. At the time this file was authored: Next.js `16.5.3`, React/React DOM `19.3.1`, Tailwind CSS `4.3.3`, `@tailwindcss/turbopack` `4.3.3`, and TypeScript `5.9.3`.
- [ ] Verify the current official docs for Next.js App Router, Tailwind CSS, build-time content loading, and the View Transitions API. Check the exact API in the installed version and record the applicable reference/API signature in the task handoff.
- [ ] Stop and ask before installing any third-party dependency not explicitly allowed by the assigned agent spec. Do not silently upgrade or downgrade dependencies.
- [ ] Read `specs.md` and the existing file being changed. Preserve unrelated user changes.

## Human-in-the-loop decisions

- Implement choices that are explicit in the active spec or already established by the codebase.
- If a missing or conflicting input changes product behavior, visual direction, user-facing claims, architecture, dependencies, or task scope, pause and ask the operator. State the known facts and the decision needed; do not present an agent guess as an approved requirement.
- Routine implementation details that do not change the agreed outcome may follow established repository patterns. Escalate when no such pattern exists or the choice has meaningful trade-offs.

## Independent review before push

- Before pushing any change intended for a pull request, have a separate agent who did not author the change review the complete candidate diff against its scope, active specs, and relevant quality requirements.
- The author owns the change and must disposition every actionable finding. Discuss alternatives with the reviewer, apply agreed fixes, and ask the reviewer to confirm significant agreed fixes against the updated diff. The reviewer may recommend a patch, but does not push on the author's behalf.
- Do not push while a consequential finding or disagreement remains unresolved. Ask the operator to decide when the agents cannot agree; record that decision and run the relevant checks again. The operator's explicit decision resolves that disagreement even if the reviewer still dissents. Push remains blocked until any action required by the decision and all other review and check requirements are complete.
- A GitHub-side Copilot review/final check is separate from this pre-push review and runs only when the operator explicitly requests it. It does not replace the independent agent review.

## Final pre-launch UX gate

- Before go-live, the operator must complete the owner-led, task-based UX walkthrough in [06 — QA & Accessibility Audit](./06-agent-qa-accessibility.md) against the final integrated release candidate.
- Treat this as a separate release gate from automated checks, accessibility verification, and Lighthouse scores. Record the walkthrough outcome and disposition of findings; do not mark the site ready for launch until the gate is complete.

## Official reference set

Use the current official page and any version selector/changelog it links to; these URLs are starting points, not substitutes for version verification.

### Next.js and React

- [Next.js App Router](https://nextjs.org/docs/app)
- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)
- [Route Handlers](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [Fetching data in Server Components](https://nextjs.org/docs/app/getting-started/fetching-data)
- [`generateStaticParams`](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)
- [Node.js file system APIs](https://nodejs.org/api/fs.html)
- [Next.js View Transitions guide](https://nextjs.org/docs/app/guides/view-transitions)
- [React `<ViewTransition>` reference](https://react.dev/reference/react/ViewTransition)

### Tailwind CSS

- [Theme variables / `@theme`](https://tailwindcss.com/docs/theme)
- [Dark mode](https://tailwindcss.com/docs/dark-mode)
- [Responsive design and breakpoints](https://tailwindcss.com/docs/responsive-design)

### Browser platform

- [View Transitions API (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API)
- [Window `requestAnimationFrame`](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame)
- [`prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- [`color-gamut`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/color-gamut)
- [`mix-blend-mode`](https://developer.mozilla.org/en-US/docs/Web/CSS/mix-blend-mode)
- [`isolation`](https://developer.mozilla.org/en-US/docs/Web/CSS/isolation)
- [MDN browser compatibility tables](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Page_structures/Compatibility_tables)
- [Web Platform Baseline](https://web.dev/baseline/)
- [Can I use](https://caniuse.com/) (secondary compatibility reference)

## Technology guardrails

### Next.js App Router

- The workspace uses Next.js `16.5.3` and React `19.3.1` at the last version check. Confirm the lockfile at task start.
- Use `app/` layouts, pages, and Route Handlers. Do not use `pages/`, `getServerSideProps`, `getStaticProps`, API Routes, or other Pages Router patterns.
- Components are Server Components unless the module begins with `'use client'`. Put the directive on the smallest interactive leaf; do not mark page/layout trees client-side to gain access to one browser API.
- Use the installed Next.js `next/font/google` exports for the Figma type system (Fraunces, Instrument Sans, and IBM Plex Mono). Attach their generated CSS-variable classes to the root layout and keep the variable names aligned with `styles/globals.css`; verify export names and options against the installed Next version.
- View-transition behavior in the App Router and React integration evolves
  quickly. Use React `<ViewTransition>` snapshots and verify the exact
  installed Next/React API before implementation.
- In Next.js 16.3+, import `<ViewTransition>` directly from `react` and keep
  route-transition configuration in the App Router view implementation.
- Use `name={`pattern-card-${slug}`}` on the uniquely named pattern-card and
  teardown snapshots. Add `app/template.tsx` wrapping route transitions in
  `<ViewTransition default="none">`, keyed by pathname.
- Avoid `backdrop-filter` blur on named fixed headers during capture. Test
  browser Back/Forward navigation explicitly.
- `params` in `app/patterns/[slug]/page.tsx` is a Promise and must be awaited.
- Run quality gates with `npm run lint` (`eslint .`), `tsc --noEmit`, and
  `npm run build`. Before launch, also run
  `PORTFOLIO_LAUNCH_CHECK=1 npm run build` to reject unfinished content.

### Tailwind CSS and Figma tokens

- This workspace uses Tailwind CSS `4.3.3` and the Tailwind Turbopack integration `4.3.3`. Use v4 CSS-first theme configuration (`@import "tailwindcss"` and `@theme`/`@theme inline`) unless the current lockfile proves otherwise.
- Do not add or edit a v3 `tailwind.config.js` for theme variables. Avoid v3 directives/config examples such as `@tailwind base` unless current installed-version docs explicitly require them.
- Map Tailwind theme namespaces to semantic CSS custom properties in `styles/globals.css`. Keep `prefers-color-scheme` as the System default and support the approved System / Light / Dark selector with a current-session-only explicit choice. Do not persist a manual choice across sessions.
- Exact design values come from the selected Figma variables. Existing values in `styles/globals.css` are a baseline, not evidence that a Figma library has been inspected.
- Preserve system behavior at `base < 640px`, `md ≥ 768px`, `lg ≥ 1024px`, and `xl ≥ 1280px`; verify actual Tailwind defaults in the installed version before changing them.

### Hybrid content layer

- Typed exports in `content/data/portfolio.ts` own site settings, skill groups,
  experience entries and pattern metadata. Long-form teardown
  narratives live in `content/patterns/*.md`; pair them with metadata at build
  time. There is no CMS or remote content fetch.
- TypeScript checks required fields and the finite pattern component-key union.
  Build-time validation checks unique slugs and component/slug correspondence;
  fail with the record and path/key rather than silently dropping data.
- Generate pattern routes from validated metadata using the current
  `generateStaticParams` API. Unknown slugs use the App Router not-found path.

### Browser APIs and animation

- Use current browser capabilities when useful; don't assume a CSS property or JavaScript API is universally available. Check its current compatibility data for the target matrix before implementation.
- Unless a feature spec requires a narrower matrix, target the latest stable desktop Chrome, Edge, Firefox, and Safari, plus Safari on iOS and Chrome on Android. Record exact browser/device versions tested; mark unavailable combinations untested and do not claim support for them.
- Treat partial support as progressive enhancement. Provide a semantic, accessible baseline first, then enable optional behavior with CSS `@supports` or JavaScript feature detection. Do not use user-agent sniffing to select behavior.
- Core content, keyboard operation, and navigation must work when an optional feature is missing, disabled, or partially implemented. Test the fallback path as well as the enhanced path; a successful build or feature-detection check alone is not browser verification.
- Ask the operator before dropping a target browser, changing core behavior to accommodate support, or adding a polyfill/dependency. Do not add a compatibility shim when a simpler native fallback preserves the task.
- Use one scheduled `requestAnimationFrame` at a time for hero scroll,
  pointer/telemetry work; update refs/DOM/CSS custom properties directly,
  throttle any text updates, and cancel the frame on cleanup, hidden document,
  or reduced-motion changes.
- Read `prefers-reduced-motion` from CSS and, when behavior depends on it, `matchMedia`; remove/restrict parallax and transition effects for users who request reduced motion.
- Detect display gamut with `matchMedia("(color-gamut: p3)")`. `CSS.supports("color", "color(display-p3 1 0 0)")` detects CSS syntax support, not the connected display gamut; do not conflate these claims in the HUD.
- Isolate the four CMYK plates with `isolation: isolate` and use `mix-blend-mode: multiply` only as an enhancement. Keep text contrast and a useful composition when blend modes are unsupported or disabled.
- Animate `transform` and `opacity`; do not animate layout, measure every frame, or update React state from pointer/scroll/frame callbacks.

## Dependency decision log

The task agent must include any proposed new package, exact version, reason, and relevant official documentation in its approval request. Do not update this table in place of asking the operator.

- `react-markdown` `10.1.0`: approved for server-rendering local pattern
  narratives as Markdown data. Reference: [react-markdown 10.1.0](https://github.com/remarkjs/react-markdown/tree/10.1.0).
