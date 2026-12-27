# Repository Constitution — `kelly.gibbens.me`

These rules apply to every coding, design, content, and QA agent working in this
repository. Read this file before acting.

## Boutique by design

This portfolio must stand out among thousands of identical developer portfolios.
Avoid generic SaaS templates, overused purple/neon gradients, floating 3D blobs,
stock-feeling hero copy, and cookie-cutter Bento cards. Every pixel, interaction
curve, micro-label, and sentence should feel intentionally authored by a senior
designer-engineer: restrained, distinctive, typographically rigorous, and
physically considered.

## Zero AI slop

No filler prose, robotic phrasing, or buzzword padding. Never use these as
generic copy: **delve, seamlessly, elevate, leverage, empower, holistic,
game-changing, cutting-edge, tapestry, testament**. Follow
[`specs/07-voice-and-tone.md`](specs/07-voice-and-tone.md) for the full
blacklist, section tone, and copy self-check.

Never invent career facts, project outcomes, metrics, or implementation
behavior. If a claim or design input is missing, ask rather than fill the gap
with plausible-sounding content.

## Technical guardrails

- Use Next.js App Router. React Server Components are the default; use
  `'use client'` only on the smallest interactive leaves.
- Use pure CSS, GPU-composited `transform`/`opacity`, and the native View
  Transitions API. Do not install Framer Motion or another heavy animation
  runtime.
- Never update React state from `pointermove`, `scroll`, or per-frame loops.
  Coalesce work with `requestAnimationFrame`, update DOM refs/CSS properties
  directly, and clean up listeners/frames.
- Meet WCAG 2.1 AA, including semantic HTML, keyboard parity, visible
  `:focus-visible`, useful `aria-live="polite"` updates, and full
  `prefers-reduced-motion` support.
- Lighthouse 100/100 across Performance, Accessibility, Best Practices, and SEO
  is a release target to measure, not a score to claim without evidence.
- Sanity stores copy/metadata only. Interactive sandboxes remain in the
  version-controlled Next.js components.

## Documentation, scope, and token discipline

- Before coding, inspect `package.json` **and** `package-lock.json` for exact
  installed versions. Verify current official, version-specific docs; never
  assume deprecated APIs.
- Do not install a third-party dependency unless it is explicitly allowed in the
  active spec and authorized for the task. Stop and ask before adding an
  unlisted dependency or changing versions.
- Follow the assigned phase. Make diff-only, targeted edits; do not regenerate
  whole files for small changes or perform speculative cleanup/refactors outside
  scope.
- Preserve unrelated working-tree changes. If requirements, Figma inputs,
  ownership, or current code are unclear, stop and ask one concise question
  instead of guessing.
- Run the smallest relevant checks and report actual results. Never fabricate a
  test, accessibility, or Lighthouse pass.

## Specification entry point

Use [`specs/README.md`](specs/README.md) to select the focused phase
specification. Keep
[`specs/00-master-architecture.md`](specs/00-master-architecture.md) and
[`specs/01-docs-and-standards.md`](specs/01-docs-and-standards.md) in context
with only the active spec and files being edited; do not load every spec for
routine work.
