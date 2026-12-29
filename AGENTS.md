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

AI slop is a voice and design failure. Avoid interchangeable layouts,
decorative micro-labels, arbitrary metrics, stock-looking graphics, and motion
without a clear purpose. Each element should earn its place in hierarchy,
identity, accessibility, or behavior.

Use eyebrow/overline text sparingly. Keep it only when it adds useful context
not already carried by the heading; never make it the default decorative
preface for every section.

## Zero AI slop

No filler prose, robotic phrasing, or buzzword padding. Never use these as
generic copy: **delve, seamlessly, elevate, leverage, empower, holistic,
game-changing, cutting-edge, tapestry, testament**. Follow
[`specs/07-voice-and-tone.md`](specs/07-voice-and-tone.md) for the full
blacklist, section tone, and copy self-check.

Start with something true, not a portfolio-copy template: a verified detail,
real decision, actual behavior, or honest constraint. Use plain words and
specific verbs. Cut any line that could describe a hundred other portfolios.
Don't manufacture a human voice with slang, jokes, confessions, invented
feelings, or deliberate typos. Read copy aloud; if it doesn't sound like
something Kelly would say to a sharp peer, rewrite it or leave it out.

Never invent career facts, project outcomes, metrics, or implementation
behavior. If a claim or design input is missing, ask rather than fill the gap
with plausible-sounding content.

## Technical guardrails

- Use Next.js App Router. React Server Components are the default; use
  `'use client'` only on the smallest interactive leaves.
- Use pure CSS, GPU-composited `transform`/`opacity`, and the native View
  Transitions API. Do not install Framer Motion or another heavy animation
  runtime.
- Use current CSS and JavaScript platform capabilities when they improve the
  experience, but verify support before relying on them. Treat partial support
  as progressive enhancement: core content, navigation, and actions must remain
  usable when an optional feature is unavailable.
- Feature-detect capabilities instead of sniffing user agents. Start with
  accessible baseline markup/styles, then layer enhancements; ask before a
  fallback would change essential behavior or require a polyfill.
- Never update React state from `pointermove`, `scroll`, or per-frame loops.
  Coalesce work with `requestAnimationFrame`, update DOM refs/CSS properties
  directly, and clean up listeners/frames.
- Meet WCAG 2.1 AA, including semantic HTML, keyboard parity, visible
  `:focus-visible`, useful `aria-live="polite"` updates, and full
  `prefers-reduced-motion` support.
- Lighthouse 100/100 across Performance, Accessibility, Best Practices, and SEO
  is a release target to measure, not a score to claim without evidence.
- Typed TypeScript objects in `content/data/` are the source of truth for
  structured site and portfolio data; `content/patterns/*.md` holds only
  long-form teardown narratives. Interactive sandboxes remain in the
  version-controlled Next.js components.

## Architecture and code clarity

- Make component, data, and state ownership explicit. Keep boundaries small and purposeful; don't add layers or generalize before the problem calls for it.
- Write for the next engineer: use descriptive names, explicit types, and straightforward control flow. Avoid clever compression, opaque one-liners, and abstractions that make behavior harder to follow.
- Keep comments for non-obvious rationale, constraints, or trade-offs. Don't narrate code that already explains itself.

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
  ownership, or current code are unclear, keep a human in the loop: state what
  is known, offer a recommendation if useful, ask one focused question, and wait
  for the decision. Never turn an unresolved product, design, behavior, content,
  architecture, or scope choice into a silent default.
- Before pushing any change intended for a pull request, get an independent
  review from a different agent that did not author the change. The author must
  disposition actionable findings, incorporate agreed fixes, run the relevant
  checks, and obtain reviewer confirmation for significant agreed fixes. If the
  agents cannot resolve a consequential disagreement, pause and ask the
  operator. Record the operator's decision; it resolves that disagreement even
  if the reviewer still dissents. The push remains blocked until any action
  required by the decision and all other review and check requirements are
  complete.
- A GitHub-side Copilot review or final check is a separate, operator-triggered
  step. Do not request or claim that check unless the operator asks for it.
- Run the smallest relevant checks and report actual results. Never fabricate a
  test, accessibility, or Lighthouse pass.

## Specification entry point

Use [`specs/README.md`](specs/README.md) to select the focused phase
specification. Keep
[`specs/00-master-architecture.md`](specs/00-master-architecture.md) and
[`specs/01-docs-and-standards.md`](specs/01-docs-and-standards.md) in context
with only the active spec and files being edited; do not load every spec for
routine work.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
