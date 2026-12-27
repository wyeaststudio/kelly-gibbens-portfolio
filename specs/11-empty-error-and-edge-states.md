# Empty, Error & Edge States — Resilience

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md), especially its boutique-craft, zero-AI-slop, documentation-first, and scope rules.

## Intent

Handle predictable friction with calm, intentional UI. Failure states should preserve the user’s orientation and offer a useful next step; they must not pretend missing data is real or expose internal errors.

## Route-level failures

### `not-found.tsx`

- Add a styled root not-found page and a useful pattern not-found state using the current App Router conventions.
- Use plain, human copy such as **“That pattern isn’t here.”** Follow with one clear recovery link: **“Back to the portfolio.”**
- Keep the same semantic tokens, type, focus ring, and responsive system. Do not use an empty screen, generic “404 Error” as the only heading, or a novelty animation.
- Unknown/invalid slugs must call the framework’s not-found path and return an actual not-found response; do not render a fake successful teardown.

### `error.tsx`

- Use the required Client Component boundary and reset contract for the installed Next.js version; verify current App Router error-boundary docs first.
- Keep the message calm and direct, for example: **“That didn’t load. Try again.”** Provide a clearly named retry button wired to the framework reset action.
- Keep stack traces, raw exception text, secrets, and Sanity payloads out of the UI. Log only safe diagnostic context on the server as appropriate.
- A failed retry remains an error, not a success-shaped placeholder.

## Sanity fetch states

- **Missing pattern document:** call the route not-found mechanism. Do not substitute a different pattern, invented summary, or fabricated demo metadata.
- **Sanity unavailable for an uncached request:** show a stable, human error state and a retry path only where the current route boundary permits it. Do not silently convert an upstream failure to an empty successful result.
- **Stale cached public content:** serve only according to the configured Next.js cache profile and documented ISR behavior. Do not claim webhook revalidation is immediate unless the selected profile and test prove it.
- **No experience/skills records:** distinguish a valid empty dataset from a request failure. Use concise copy and omit nonexistent entries; never synthesize roles, dates, or skills.
- Preserve static identity and verified site copy when optional site settings are missing. Do not fabricate Sanity content to make a layout look full.
- Keep revalidation failures explicit and private; never expose the shared secret or webhook signature.

## Input and device edge states

### Touch and coarse pointer

- For `@media (pointer: coarse)` or an equivalent capability check, render `CmykPlates` as a stable static composition; do not require touch-drag parallax.
- Do not leave an essential action available only on `:hover`. Use focus/selected/active states that work on touch and keyboard. Apply hover-only decoration only inside a verified hover-capable/fine-pointer media query.
- Keep interactive targets usable at mobile widths. Touch does not trigger hidden hover menus or sticky states that cannot be dismissed.

### Overflow and long content

- Support narrow viewports down to **320 CSS px** without page-level horizontal overflow. Data-table regions may scroll locally only when labeled, keyboard-reachable, and free of scroll traps.
- Let long organization names, role titles, pattern titles, and labels wrap. Use `overflow-wrap: anywhere` where necessary; do not clip meaningful information.
- Truncate only nonessential visual summaries, and keep the full text available to assistive technology or on the destination route. Do not line-clamp headings, action labels, accessibility instructions, or resume content.
- Bento controls may wrap into multiple rows. Keep action names, selected pills, table headers, and error/status text legible; do not shrink text to preserve a rigid card height.
- For code samples and dense tables, contain overflow within an explicitly labeled region rather than overflowing the page.

### Bento layout and state resilience

- Each sandbox must remain understandable when data is empty, no filters match, an async action errors, a step is unavailable, or `IntersectionObserver` is absent.
- `ScrollDataOverlay` reserves/overlays its action bar so expanded/collapsed states do not create CLS. If the observer is unavailable, keep controls available in a stable default state.
- Focus must remain visible and unobscured after state changes, error recovery, and responsive reflow.

## Explicitly out of scope

Do not add infrastructure or UI for:

- Offline-first caching, service workers, or background sync.
- User accounts, permissions, or a CMS editing interface.
- Arbitrary retry queues, client-side circuit breakers, or synthetic demo backends.
- Localization or language switching.
- Complex browser-specific animation shims or a bespoke physics engine.
- Endless responsive breakpoints or device-specific layout forks.
- Fabricated fallback resume records or placeholder career metrics.

Handle the listed accessible and deployment realities; ask before expanding beyond them.

## Acceptance checks

- [ ] Missing pattern, upstream failure, valid empty data, and retry are distinguishable.
- [ ] No raw stack trace, secret, or fabricated data appears in the UI.
- [ ] Touch/coarse-pointer behavior is complete without hover/parallax.
- [ ] 320px viewport, long headings, long organization names, dense table, and code overflow do not break the page.
- [ ] Bento empty/error/fallback states preserve labels, focus, and layout.
- [ ] Reduced-motion, keyboard, and print rules remain effective in fallback states.
