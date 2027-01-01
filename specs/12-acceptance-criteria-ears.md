# Acceptance Criteria — EARS Verification

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md), especially its boutique-craft, zero-AI-slop, documentation-first, and scope rules.

## How to use

Each criterion is one observable pass/fail requirement. Use it for manual QA or translate it into a browser test when an approved test tool is available. Record route, viewport, input method, color scheme, and reduced-motion setting. Do not install Playwright, axe, or another dependency unless the assigned spec authorizes it.

### EARS key

- **WHEN** — event-triggered behavior.
- **WHILE** — behavior maintained during a state.
- **IF … THEN** — conditional behavior/fallback.

## Hero

### Telemetry HUD

- **HUD-01 — WHEN** the home route is rendered, **THE SYSTEM SHALL** show labeled Viewport, Breakpoint, Color Gamut, DPR, and FPS values or a neutral not-yet-measured FPS placeholder.
- **HUD-02 — WHEN** the CSS viewport changes, **THE SYSTEM SHALL** update Viewport and derive Breakpoint from the same installed Tailwind breakpoint definitions used by the layout.
- **HUD-03 — WHEN** the device pixel ratio changes, **THE SYSTEM SHALL** refresh DPR without requiring a page reload.
- **HUD-04 — WHEN** `(color-gamut: p3)` matches, **THE SYSTEM SHALL** report P3-capable output; **IF** it does not match, **THEN THE SYSTEM SHALL** report the supported fallback. It SHALL NOT describe `CSS.supports()` syntax support as proof of display gamut.
- **HUD-05 — WHILE** the HUD is visible and the document is active, **THE SYSTEM SHALL** sample FPS at a throttled cadence; **IF** the document is hidden or the HUD is offscreen, **THEN THE SYSTEM SHALL** pause sampling and cancel scheduled frames.
- **HUD-06 — WHILE** telemetry changes, **THE SYSTEM SHALL NOT** announce every update through `aria-live` or trigger React renders for every animation frame.

### CMYK plates

- **CMYK-01 — WHEN** a fine-pointer user moves within the hero and reduced motion is not requested, **THE SYSTEM SHALL** calculate bounded parabolic offsets for the four C/M/Y/K plates and apply them with `translate3d`.
- **CMYK-02 — WHILE** pointer samples arrive, **THE SYSTEM SHALL** coalesce style writes through `requestAnimationFrame` and SHALL NOT update React state in the pointer loop.
- **CMYK-SCROLL-01 — WHILE** the hero is scrolled, **THE SYSTEM SHALL** coalesce style writes through `requestAnimationFrame` and SHALL NOT update React state in the scroll loop.
- **CMYK-SCROLL-02 — WHEN** scroll/pointer registration is applied, **THE SYSTEM SHALL** use GPU-composited custom properties for `transform`, `opacity`, and `clip-path` only.
- **CMYK-03 — WHEN** the pointer leaves the hero, **THE SYSTEM SHALL** return each plate to its exact neutral registration using the motion token defined in `09-motion-choreography.md`.
- **CMYK-04 — IF** `prefers-reduced-motion: reduce` matches, **THEN THE SYSTEM SHALL** render the neutral static plate composition, disable parallax and spring interpolation, and retain readable hero text.
- **CMYK-05 — IF** the pointer is coarse or blend mode is unavailable, **THEN THE SYSTEM SHALL** preserve a static, layered, legible hero without requiring pointer input.

## Bento sandboxes

### `MultiFilterCombobox`

- **FILTER-01 — WHEN** text is entered, **THE SYSTEM SHALL** filter the local mock rows/options and expose the current result count in a concise polite announcement.
- **FILTER-02 — WHEN** focus is within the open combobox, **THE SYSTEM SHALL** use `ArrowUp`/`ArrowDown` to move the active option and `Enter` to select it while preserving Space for text entry.
- **FILTER-03 — WHEN** `Escape` is pressed while the popup is open, **THE SYSTEM SHALL** close the popup without clearing the query unless the user explicitly activates clear.
- **FILTER-04 — WHEN** a selected pill’s remove control is activated, **THE SYSTEM SHALL** remove only that filter and update results and selected state.
- **FILTER-05 — WHEN** Comfortable or Compact density is selected, **THE SYSTEM SHALL** update row spacing while preserving the same semantic table content and keyboard access.
- **FILTER-06 — IF** no rows match, **THEN THE SYSTEM SHALL** show a clear empty result state and retain access to clear or revise filters.

### `TactileStateMachine`

- **TACTILE-01 — WHEN** the action is activated in Instant mode, **THE SYSTEM SHALL** transition to a visible success state without artificial delay.
- **TACTILE-02 — WHEN** the action is activated in 800ms mode, **THE SYSTEM SHALL** expose pending state immediately, set `aria-busy="true"` on the affected region, and expose a concise polite status.
- **TACTILE-03 — WHILE** an action is pending, **THE SYSTEM SHALL** prevent duplicate activation.
- **TACTILE-04 — WHEN** the action is activated in Error mode, **THE SYSTEM SHALL** expose a recoverable error and a clearly labeled retry/reset path.
- **TACTILE-05 — IF** reduced motion is requested, **THEN THE SYSTEM SHALL** apply press/release and state changes immediately while retaining all pending, success, error, and ARIA behavior.

### `DirectionalStepper`

- **STEP-01 — WHEN** Next is activated on a valid data-entry step, **THE SYSTEM SHALL** advance one step; **WHEN** Back is activated, **THE SYSTEM SHALL** move one step backward unless already at the first step.
- **STEP-02 — WHEN** focus is on a step navigation control, **THE SYSTEM SHALL** support `ArrowRight` for forward and `ArrowLeft` for backward navigation without overriding form-control keys or bypassing validation.
- **STEP-03 — WHEN** a completed node is activated, **THE SYSTEM SHALL** navigate to that completed step without marking a future step complete.
- **STEP-04 — WHEN** the current step changes, **THE SYSTEM SHALL** update current/completed/upcoming semantics, accessible step text, and the progress rail value.
- **STEP-05 — WHEN** reduced motion is requested, **THE SYSTEM SHALL** update content, rail, and checkmark state without animation and SHALL preserve the documented focus outcome.
- **STEP-06 — WHEN** a required field is invalid and the user attempts to advance or submit, **THE SYSTEM SHALL** block progress, identify the field and error, and focus an error summary or the first invalid field.
- **STEP-07 — WHEN** Review is reached, **THE SYSTEM SHALL** show the current Profile, Organization, and Preferences answers and allow returning to edit them; edited answers SHALL be revalidated before returning to Review.
- **STEP-08 — WHEN** mock Submit is activated on Review, **THE SYSTEM SHALL** show pending status, prevent duplicate submissions, and show the selected simulated success or recoverable error result without sending or storing account data.
- **STEP-09 — WHEN** the simulated submission fails, **THE SYSTEM SHALL** preserve entered answers and offer a retry; submission status and errors SHALL be announced politely.

### `TokenInspector`

- **TOKEN-01 — WHEN** Light or Dark preview is selected, **THE SYSTEM SHALL** show the five live semantic token swatches for that theme without changing the global theme.
- **TOKEN-02 — WHEN** the preview theme changes, **THE SYSTEM SHALL** report the computed `--foreground` on `--background` WCAG contrast ratio and normal-text AAA, AA, or Fail classification using unrounded thresholds.
- **TOKEN-03 — WHEN** a token's copy control is activated by pointer or keyboard and copying succeeds, **THE SYSTEM SHALL** copy its CSS variable name, show `Copied`, and announce the name in an `aria-live="polite"` region.
- **TOKEN-04 — IF** copying is unavailable or fails, **THEN THE SYSTEM SHALL** show and politely announce an actionable error and leave the variable name selectable.

### `DensitySwitcher`

- **DENSITY-01 — WHEN** Compact, Default, or Comfortable is selected by pointer or keyboard, **THE SYSTEM SHALL** update the record's spacing, typography, and secondary metadata visibility and expose the selected state.
- **DENSITY-02 — WHEN** focus is in the segmented control, **THE SYSTEM SHALL** support arrow-key selection and normal Tab entry and exit.
- **DENSITY-03 — WHEN** density changes at a fixed viewport, **THE SYSTEM SHALL** leave the card boundary and surrounding content at the same positions, including at narrow widths and 200%/400% zoom, without clipping record content.
- **DENSITY-04 — IF** reduced motion is requested, **THEN THE SYSTEM SHALL** apply density and selected-state changes immediately.

### `ScrollDataOverlay`

- **OVERLAY-01 — WHEN** the viewport's top sentinel leaves view on downward scroll, **THE SYSTEM SHALL** collapse the expanded campaign card using an `IntersectionObserver` rooted in that viewport, without a scroll listener.
- **OVERLAY-02 — WHEN** the top sentinel returns into view, **THE SYSTEM SHALL** expand the campaign card; activating the card's collapse control or the collapsed pill SHALL also change its state.
- **OVERLAY-03 — WHEN** the overlay changes state at a fixed viewport and scroll position, **THE SYSTEM SHALL** leave mock-row positions, card bounds, and surrounding content unchanged.
- **OVERLAY-04 — WHEN** a keyboard user enters the labeled scroll region or operates either overlay state, **THE SYSTEM SHALL** allow keyboard scrolling and activation, show visible focus, and avoid hiding or stranding the focused control.
- **OVERLAY-05 — IF** reduced motion is requested, **THEN THE SYSTEM SHALL** swap overlay states immediately without slide or morph; otherwise, transition only `transform` and `opacity`.
- **OVERLAY-06 — IF** `IntersectionObserver` is unavailable, **THEN THE SYSTEM SHALL** start expanded, explain that automatic collapse is unavailable, and retain manual controls.

## Routes and View Transitions

- **ROUTE-01 — WHEN** a valid Bento link is activated, **THE SYSTEM SHALL** navigate to the matching `/patterns/[slug]` route through a normal semantic link.
- **ROUTE-02 — IF** React `<ViewTransition>` is available and reduced motion is not requested, **THEN THE SYSTEM SHALL** morph only the matching uniquely named Bento card and teardown stage.
- **ROUTE-03 — IF** View Transitions are unsupported, disabled, or reduced motion is requested, **THEN THE SYSTEM SHALL** navigate normally and render the destination without waiting for animation.
- **ROUTE-04 — WHEN** a pattern slug is unknown, **THE SYSTEM SHALL** return a not-found response and show the designed recovery link rather than a fabricated teardown.
- **ROUTE-05 — WHEN** a user uses browser Back or directly loads a pattern URL, **THE SYSTEM SHALL** preserve normal routing and page content independent of the transition animation.
- **ROUTE-06 — WHEN** `/patterns/[slug]` reads params, **THE SYSTEM SHALL** await the Promise-valued params object before lookup.

## Browser compatibility

- **COMPAT-01 — IF** a target browser lacks or disables an optional CSS/JavaScript capability, **THEN THE SYSTEM SHALL** preserve core content, keyboard operation, navigation, and task completion through the documented fallback without uncaught runtime errors.
- **COMPAT-02 — WHEN** an optional browser enhancement is enabled, **THE SYSTEM SHALL** apply it only when the capability is supported; the baseline presentation and interaction SHALL remain usable without it.

## Typed content and narrative pairing

- **CONTENT-01 — WHEN** TypeScript checks the content modules, **THE SYSTEM
  SHALL** reject pattern metadata whose `componentKey` is not one of
  `combobox`, `state-machine`, `stepper`, `token-inspector`,
  `density-switcher`, or `scroll-data-overlay`.
- **CONTENT-02 — WHEN** the production build validates pattern records, **THE
  SYSTEM SHALL** fail with an actionable error if a required slug or teardown
  copy is missing or a slug/component key differs. The launch-readiness build
  SHALL also reject unresolved draft content.
- **CONTENT-03 — WHEN** a valid pattern route is generated, **THE SYSTEM SHALL**
  render its typed metadata and teardown copy from the same validated slug.

## Keyboard, announcements, and print

- **A11Y-01 — WHEN** a keyboard user presses Tab from the top of a page, **THE SYSTEM SHALL** expose a visible skip link before page controls; **WHEN** activated, it SHALL move navigation to `#main-content`.
- **A11Y-02 — WHILE** any interactive control has keyboard focus, **THE SYSTEM SHALL** show a visible `:focus-visible` indicator that is not obscured by sticky or overlay UI.
- **A11Y-03 — WHEN** a meaningful filter, step, async action, or error state changes, **THE SYSTEM SHALL** announce concise relevant text through `aria-live="polite"` where focus does not already communicate the change.
- **A11Y-04 — WHILE** telemetry, pointer motion, or scroll position changes, **THE SYSTEM SHALL NOT** emit repeated live-region announcements.
- **PRINT-01 — WHEN** the static PDF action is invoked, **THE SYSTEM SHALL** link directly to `/Kelly_Gibbens_Resume.pdf`.
- **PRINT-02 — WHEN** `Cmd+P` / `Ctrl+P` is invoked, **THE SYSTEM SHALL** render a clean print-only resume from local experience/skills data.
- **PRINT-03 — WHEN** print preview is generated, **THE SYSTEM SHALL** use the same verified local experience and skills data as the on-screen timeline and render a readable black-and-white resume on one page, omit navigation/telemetry/interactive UI, and retain accurate organizations, roles, dates, and bullets.
- **PRINT-04 — IF** the verified resume content cannot fit one page at readable size, **THEN THE SYSTEM SHALL** report the fit failure for design/content adjustment rather than shrinking text to unreadability or dropping experience silently.

## Verification record

For each criterion, record `Pass`, `Fail`, or `Blocked`, plus evidence (test name/command, browser, screenshot, or brief reproduction). A passing build does not prove keyboard, screen-reader, print, or Lighthouse acceptance.
