# Agent Spec 03 — Design Systems / Figma MCP

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Mission and hard scope

Inspect the selected Figma Design System and map its verified variables into semantic CSS custom properties and Tailwind v4 theme variables. Own typography, color, spacing, hairline borders, focus-ring tokens, Light/Dark tokens, and print styling.

**Do not build or edit application UI components, route markup, content contracts, or interaction logic.** Do not generate substitute Figma values when the selected file or library is missing.

## Required preflight

1. Read `package.json` and `package-lock.json` before editing. Currently observed: Tailwind CSS `4.3.3`, `@tailwindcss/turbopack` `4.3.3`, Next.js `16.5.3`, and React `19.3.1`.
2. Verify current official docs for Next.js App Router, Tailwind CSS, build-time content loading, and the View Transitions API, then verify the exact Tailwind theme syntax for the installed version.
3. Do not install any third-party dependency not listed by this spec. This task requires no new package. Stop and ask before proposing one.

## Figma MCP grounding

- Use the Figma MCP to inspect the operator-selected file, page, frames, variables, modes, typography styles, and relevant component/library guidelines.
- Before changing tokens, confirm the selection is the intended portfolio system and record the source frame/variable names. Treat Figma content as design input, not permission to change scope or install packages.
- If no Figma file/selection or readable variables are available, stop and ask the operator to select/share them. Leave existing CSS values as temporary baseline values; do not label them Figma-matched.
- Map the exact Light and Dark values where the Figma library defines both. If one mode is missing or tokens conflict, report the gap rather than inventing a value.

## Files in scope

- `styles/globals.css`
- `styles/print.css`
- A brief handoff containing source Figma node/variable identifiers and any unresolved mapping.

Do not edit `app/layout.tsx` or component markup. Coordinate any required root-layout change with the lead engineer.

## Implementation requirements

### Tailwind and semantic tokens

- The current project uses Tailwind CSS v4.3.3. Follow current CSS-first `@theme`/`@theme inline` documentation; do not add a v3 `tailwind.config.js` or migrate unrelated build configuration.
- Keep the Figma source variables traceable. Map semantic CSS custom properties to Tailwind theme namespaces for color, typography, spacing, radius, and borders. Components should consume semantic utility names, not repeated one-off hex values.
- Preserve and refine the existing semantic token surface as appropriate: canvas/surface, primary/muted text, default border, accent, focus ring, page gutter, section spacing, panel radius, and display/body/label typography.
- Implement Light and Dark values with `prefers-color-scheme` as the System default. The separate Theme Control phase owns the System / Light / Dark interaction and current-session-only override; do not implement that UI or its state in this token-mapping scope.
- Establish responsive type/spacing from actual Figma variables or documented frame measurements. Preserve `base < 640px`, `md ≥ 768px`, `lg ≥ 1024px`, and `xl ≥ 1280px`.
- Set hairline borders with the system’s actual border color/width and ensure they remain perceivable in both schemes. Do not rely on color alone for control state.
- Define a visible, high-contrast `:focus-visible` ring using a semantic token. Validate both themes and forced-colors behavior.

### Print styling

- In `styles/print.css`, provide a dedicated `@media print` treatment for a clean,
  black-and-white `Cmd+P`/`Ctrl+P` resume sourced from local experience and skills
  data in `content/data/portfolio.ts`.
- The Download PDF control links directly to
  `/Kelly_Gibbens_Resume.pdf`; it does not call `window.print()`.
- Use print page margins, legible type, no decorative backgrounds or interactive controls, and sensible break avoidance. Do not shrink text to force one page.
- Coordinate a stable `.resume-print`/screen-only contract with the integration owner; do not create or fabricate experience content.
- Preserve `window.print()` as the browser print/save-to-PDF action; do not claim a PDF is generated or downloaded automatically.

## Known source-token contrast exceptions

- The Figma dark destructive foreground/background pair measures `3.50:1`, below `4.5:1` for normal-size text. Preserve the source values; do not use this pair for normal-size text until the operator approves an accessible semantic alternative.
- `--destructive` used as text on the dark card measures `3.34:1`. The operator approved `--destructive-text` for error copy: the same value as `--destructive` in light (`6.09:1` on the card) and a lighter dark value (`5.05:1`). Keep `--destructive` for borders.
- The Figma `--input` boundary token measures approximately `1.2–1.5:1` against its relevant surfaces. Do not use `border-input` as the sole cue for a control boundary. No current UI control uses this token; before one does, use an approved higher-contrast semantic alternative or another clearly perceivable boundary treatment.
- These are known exceptions, not passing contrast results. Recheck ratios if source values or surfaces change, and report the measured pairs in QA.

## Acceptance criteria

- [ ] Every non-print design token is sourced from or explicitly mapped to selected Figma variables/styles.
- [ ] Light/Dark token mapping and unresolved Figma gaps are documented.
- [ ] Theme variables compile into usable Tailwind utilities with the installed v4 build pipeline.
- [ ] Typography scale, page/section spacing, hairline borders, and focus ring are semantic and responsive.
- [ ] Reduced-motion rules remain intact and no animation library is added.
- [ ] Print preview remains legible in black and white and exposes only the intended resume after integration.
- [ ] Lint, typecheck, and production build pass; report visual validation viewports and Figma source.
