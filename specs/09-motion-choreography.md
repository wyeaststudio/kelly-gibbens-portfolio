# Motion Choreography — Motion & Feel Language

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md), especially its boutique-craft, zero-AI-slop, documentation-first, and scope rules.

## Intent

Motion should feel like precise physical feedback, not decoration. Use a small shared timing vocabulary, restrained travel, and clear cause/effect. Motion must never delay input, hide state, or carry meaning that is unavailable without animation.

## Motion tokens

Treat these values as the project motion vocabulary. Map them to CSS custom properties in `styles/globals.css`; component code should consume the tokens rather than repeat timing literals. Verify current Tailwind/CSS support before changing token syntax.

| Token | Value | Use |
| --- | --- | --- |
| `--motion-duration-press` | `120ms` | Tactile press/hover response; quick acknowledgement, not a bounce. |
| `--motion-duration-state` | `220ms` | Local state change, filter/selection indicator, stepper status. |
| `--motion-duration-route` | `340ms` | Shared-element route morph, only when supported and motion is allowed. |
| `--motion-duration-settle` | `560ms` | CMYK plate return to rest after pointer leave. |
| `--motion-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Most state transitions and press-in. |
| `--motion-ease-enter` | `cubic-bezier(0.16, 1, 0.3, 1)` | Calm entrance/settle without overshoot. |
| `--motion-ease-elastic` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | One restrained spring-like release for tactile/plate return. |
| `--motion-ease-route` | `cubic-bezier(0.22, 1, 0.36, 1)` | Shared-element route morph. |

These durations are upper bounds, not a requirement to animate every property. Avoid staggered delays unless they communicate sequence. Prefer opacity/transform; never animate height, width, margin, padding, top, or left for routine state feedback.

## Physical feel

### `CmykPlates`

- Fine-pointer movement follows the pointer with a bounded, low-amplitude parabolic registration offset; update plate CSS properties in one `requestAnimationFrame`.
- Hero scroll also adjusts plate registration through GPU-only CSS custom
  properties. Schedule scroll and pointer work in a bounded RAF pattern.
- Write only `transform`, `opacity`, and `clip-path`; never state setters or DOM
  measurement loops inside scroll/pointer listeners.
- While tracking, do not transition every pointer sample. On pointer leave, return to the exact neutral transform over `560ms` with `--motion-ease-elastic`.
- Use distinct but restrained depth multipliers for C/M/Y/K plates; no plate should travel more than `24px` at the largest supported hero size. Scale the maximum down on narrow viewports.
- No inertia loop, accumulating drift, or extra spring library. The CSS easing is the spring-like settle; it must not change plate dimensions or move text.

### `MultiFilterCombobox`

- Animate the filter popup with a short opacity and transform transition.
  Closing removes it from interaction and the accessibility tree immediately.
- Use restrained focus, option, selection, and pill feedback without delaying
  search results or moving surrounding content through animation.
- Filtered-out user rows fade over `250ms` before leaving the visual layout;
  restored rows fade in over `250ms` using `@starting-style`.
  Their result count and accessibility state update immediately. This
  user-requested duration is an exception to the standard state timing.
  Without discrete display transitions, remove rows immediately; do the same
  when reduced motion is requested.
- Each column header sorts ascending, descending, then restores the original
  order. Rows slide to their new positions over `250ms` with a transform-only
  Web Animations API animation, and the sort arrow rotates to match. Reorder
  immediately when reduced motion is requested.
- Row density changes ease the cell padding over `250ms`. This user-requested
  transition is an exception to the rule against animating padding. Apply the
  change immediately when reduced motion is requested.

### `SelectCards`

- Cards lift `2px` on hover and press to `scale(0.98)`. A picked control pops
  once with `--motion-ease-elastic`.
- Selecting a card draws a `2px` `--accent` outline around it over `400ms`, and
  deselecting retracts it. The background doesn't change. This animates
  `stroke-dashoffset`, an exception to the transform and opacity rule.
- Changing card size opens or closes the icon and description over `250ms`.
  This animates grid rows and padding, an exception to the transform and opacity
  rule.
- Reduced motion applies every change immediately.

### `ScrollDataOverlay`

- Take 250ms for the card-to-circle transition: the card clips down to the
  bottom-right corner and fades while the `+` rotates and scales in. Dismissal
  fades the card out over 250ms. Animate only `clip-path`, `transform`, and
  `opacity`; keep mock rows and surrounding layout stationary.
- Press the card in slightly while it is held. The X turns on hover, shrinks on
  press, and spins down as the card fades.
- Under reduced motion, swap states and dismiss immediately, with no press or
  spin.

## Directionality

For `DirectionalStepper`, make spatial motion agree with logical progress:

- **Forward / Next:** outgoing step content moves `12px` toward negative X; incoming content begins `12px` toward positive X and settles at `0`.
- **Backward / Back:** outgoing content moves `12px` toward positive X; incoming content begins `12px` toward negative X and settles at `0`.
- Completed-node revisits use the same direction rule based on the destination index, not the input device.
- The rail grows from the left with `transform: scaleX(...)` and a left transform origin. Its final value updates immediately when motion is reduced.
- Keep DOM order, focus order, and announced step order logical. A visual direction must not reverse keyboard navigation semantics.

## In-page section navigation

- Use native fragment links for deliberate navigation between sections of the
  single-page portfolio. Smooth scrolling is a restrained navigation aid, not
  control over the user's scroll position.
- Keep wheel, touch, keyboard, browser history, and direct fragment URLs native.
  Do not intercept scrolling, trap the viewport, snap between sections, or
  connect scroll position to decorative animation.
- Ensure the destination heading is visible below any sticky header and that
  keyboard focus and the URL fragment identify the destination.
- When `prefers-reduced-motion: reduce` matches, scroll immediately with
  `scroll-behavior: auto`; preserve the same destination, focus, and history
  behavior.

## View Transitions

- Import `<ViewTransition>` directly from `react` and use
  `name={`pattern-card-${slug}`}` for every unique Bento card snapshot.
- Wrap route transitions in `app/template.tsx` with
  `<ViewTransition default="none">`, keyed by pathname.
- Avoid `backdrop-filter` blur on named fixed headers during capture. Test
  browser Back/Forward navigation explicitly.
- Use `340ms` and `--motion-ease-route` for the shared element only. Do not animate the entire page with a generic zoom or parallax.
- Preserve ordinary link navigation when the API is unsupported or reduced
  motion is requested. Use React `<ViewTransition>` snapshots, normal `<Link>`
  navigation, and browser Back/Forward without custom history handling.
- Treat route morphs and other modern motion APIs as progressive enhancements. The route, content, focus, and browser navigation must work in target browsers without the enhancement; verify both paths against the matrix in `01-docs-and-standards.md`.

## Reduced-motion degradation matrix

When `(prefers-reduced-motion: reduce)` matches, apply the fallback in this table. Do not merely shorten motion while retaining pointer-driven or decorative movement.

| Component / behavior | Reduced-motion fallback |
| --- | --- |
| `TelemetryHud` | Metrics may update at a low, throttled cadence; no animated digits, ticker, or live-region announcements. |
| `CmykPlates` | Render the static layered plates at neutral offsets. Disable pointer parallax, elastic settle, and transition interpolation. |
| `MultiFilterCombobox` | Filtering and selection update immediately. No animated popup, pill travel, row fade, or count tween. |
| `ShowcaseCard` | Open and close without a height, chevron, or content transition. |
| `SelectCards` | Apply selection and card size changes immediately with no lift, press, pop, or transition. |
| `DirectionalStepper` | Swap the step content immediately; update progress/check state without rail/check animation; skip the invalid-field shake. Keep focus and announcements unchanged. |
| `ScrollDataOverlay` | Swap expanded and collapsed states immediately; preserve focus and manual controls. |
| Bento-to-pattern route | Use normal navigation or an instantaneous transition; do not delay or hide destination content. |
| In-page section navigation | Move to the fragment destination immediately; preserve focus and browser history. |
| Career filters and other controls | Update selected/result state immediately. No sliding indicator, automatic scrolling, or animated count. |

Keep focus rings, control state, and useful hover/focus feedback visible in reduced motion. Reduced motion does not mean reduced functionality.

## Acceptance checks

- [ ] Every motion uses a listed duration/easing token or documents why it cannot.
- [ ] Motion is limited to transform/opacity and does not introduce layout shift.
- [ ] Pointer samples are RAF-coalesced with no React state updates in loops.
- [ ] Reduced-motion fallbacks match the matrix and preserve state/focus.
- [ ] In-page section links scroll smoothly by default and immediately with reduced motion; no scroll hijacking or snapping is present.
- [ ] Touch/coarse-pointer behavior never depends on hover or parallax.
