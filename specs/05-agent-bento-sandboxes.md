# Agent Spec 05 — Product UI / Bento Sandboxes

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Mission and hard scope

Build `BentoCard.tsx` and six self-contained, inspectable sandboxes under
`components/patterns/` and `components/bento/`. Deliver realistic interactions
that remain usable with keyboard, screen reader, touch, reduced motion, and no
animation support.

**Do not edit local content contracts/loaders, `styles/globals.css`, print CSS, hero components, or the `/patterns/[slug]` route page.** Provide the route owner with the transition-name contract; do not create a duplicate route implementation.

## Required preflight

1. Read `package.json` and `package-lock.json` for exact installed versions before writing code. Current snapshot: Next `16.5.3`, React `19.3.1`, Tailwind `4.3.3`.
2. Verify current official docs for Next.js App Router, Tailwind CSS, local content loading, and the View Transitions API. Verify the current Next/React route-transition API and browser support against these exact versions before implementation.
3. Do not install any third-party dependency not listed in this spec. No new package is authorized; stop and ask before adding one.

## Files in scope

- `components/patterns/BentoCard.tsx`
- `components/patterns/MultiFilterCombobox.tsx`
- `components/patterns/TactileStateMachine.tsx`
- `components/patterns/DirectionalStepper.tsx`
- `components/bento/TokenInspector.tsx`
- `components/bento/DensitySwitcher.tsx`
- `components/bento/ScrollDataOverlay.tsx`
- Local CSS module(s) only when component-local styling is needed.

## Shared interaction contract

- Prefer separate `'use client'` leaves for local interaction. Keep static labels, surrounding page sections, and route shell server-rendered.
- Use deterministic local data where a demo needs sample content.
- Use native HTML controls where appropriate, semantic tables, labels, and buttons. Provide visible focus, accessible names, usable touch targets, and `aria-live="polite"` only for meaningful state/result changes.
- No React state updates from pointer/scroll/RAF loops.
- Use CSS-only `transform`/`opacity` motion; honor `prefers-reduced-motion`. Motion is never required for state comprehension or task completion.

## Bento cards and route transition contract

- Arrange six cells in one column on mobile and two columns on tablet and
  desktop.
- Each card has a concise title, problem statement, demo, and real link to its canonical `/patterns/[slug]` route.
- Nested controls inside a card must have independent, usable hit targets.
  Activating a child control must not unexpectedly activate the surrounding
  route link. Check pointer, touch, and keyboard behavior, and ensure the card
  does not create a focus trap.
- Use a stable unique shared-element name for each card/stage pair. Keep the card anchor and destination stage names identical, unique per simultaneously rendered element, and deterministic from the pattern slug.
- Preserve normal Next `<Link>` navigation/fallback. Do not replace links with a custom history implementation or assume browser animation support.
- Import `<ViewTransition>` directly from `react`. Give each card snapshot
  `name={`pattern-card-${slug}`}` and coordinate the same slug with its
  teardown stage. Add `app/template.tsx` wrapping route transitions with
  `<ViewTransition default="none">`, keyed by pathname.
- Coordinate the exact slug/name mapping with the route integration owner. Do not add `view-transition-name` broadly to every card, causing duplicate names.
- Coordinate the `token-inspector`, `density-switcher`, and
  `scroll-data-overlay` slugs with the route owner.

## Sandbox behavior

### 1. `MultiFilterCombobox`

- Provide a deterministic table of fictional users with online/offline status.
  Search names and filter by role and status; selections within one category
  match any selected value, while categories combine. Include removable selected
  pills and a **Comfortable / Compact** density toggle.
- Use a coherent combobox/listbox pattern with `aria-expanded`, `aria-controls`, active descendant/highlight, selected state, and announced result count. Keep IDs unique and popup labels programmatically connected.
- `ArrowUp`/`ArrowDown` navigate options; `Enter` selects; `Escape` closes without clearing the query unless explicitly requested; `Tab` follows normal document order. Space remains available for text entry. Do not trap focus or steal browser shortcuts.
- Announce only meaningful result updates. Ensure no-results, selected, and clear-filter states are understandable without color.

### 2. `TactileStateMachine`

- Demonstrate idle, pending, success, and recoverable error for an action. A labeled latency selector provides **Instant**, **800ms**, and **Error** modes.
- Set `aria-busy="true"` on the affected region only while pending; provide a concise `aria-live="polite"` status. Disable duplicate requests while pending and provide an explicit retry/reset path.
- Use a CSS spring-press effect on the button/card via transform, with reduced-motion behavior and no dependency.

### 3. `DirectionalStepper`

- Present a mock account setup form with Profile, Organization, Preferences,
  and a final Review step. Require a display name, organization name, and
  Compact / Comfortable interface density. Review summarizes the current
  answers and lets users return to edit them.
- Validate required fields before advancing or submitting. Show field-specific
  errors connected to the inputs and direct focus to an error summary or the
  first invalid field. Revalidate edits before allowing a return to Review.
- On Review, provide a labeled success/error simulation control and a mock
  Submit action. Show pending, success, and recoverable error states; prevent
  duplicate submissions while pending and preserve answers for retry. The demo
  must not send, store, or require real account data.
- Implement **Back**/**Next**, clickable completed nodes, current/completed/upcoming semantics, a `scaleX` rail, and SVG checkmark state.
- Support `ArrowLeft`/`ArrowRight` on step navigation controls without
  overriding arrow keys in form fields or segmented controls. Forward keyboard
  navigation must pass the same validation as Next. Preserve normal `Tab`
  sequence.
- Focus the new step heading on step changes; focus the invalid field when validation blocks progress. Keep focus on Submit during submission status changes.
- Announce submission status and errors politely; retain focus or move it to
  the status in a documented, predictable way.
- Motion may animate the rail/check, but the state must be visible and correct with reduced motion.

### 4. `TokenInspector`

- Show swatches for the live `--background`, `--foreground`, `--border`,
  `--muted`, and `--ring` tokens in a card-scoped Light/Dark preview. Read the
  actual Gibbens theme values; do not duplicate or invent palette values.
  Switching the preview must not change the site's global theme.
- Accept an initial preview theme as a prop; keep subsequent preview and copy
  feedback state local to the card. Coordinate with the token owner if scoped
  access to both themes requires changes outside this spec's file ownership.
- Display the computed WCAG contrast ratio for `--foreground` against
  `--background` and label normal-text results AAA (at least 7:1), AA (at
  least 4.5:1), or Fail. Apply thresholds before rounding the displayed ratio.
  Account for the source tokens' `oklch()` colors when computing relative
  luminance; if a value cannot be resolved, report that rather than a guessed
  ratio or conformance label.
- Make each variable name a keyboard-operable copy button. On success, show
  `Copied` and announce the copied name via `aria-live="polite"`. If clipboard
  access is unavailable or fails, show and announce an actionable error; keep
  the variable name selectable.
- Label the preview control and expose its selected state; preserve visible focus
  and normal Tab navigation.

### 5. `DensitySwitcher`

- Render one fictional candidate record with a labeled Compact / Default /
  Comfortable segmented control. Accept an initial density as a prop; keep
  subsequent selection state local to the card.
- Use `--row-py` and `--text-scale` to control spacing and typography, including
  line-height and secondary metadata visibility. Keep essential record content
  available in every mode.
- Use native radio-group keyboard behavior: Tab enters or leaves the group;
  arrow keys change the selected mode. Expose the selected state, visible focus,
  and accessible labels.
- Reserve space for all density states so changing modes does not move the card
  boundary or surrounding content at a fixed viewport. Do not clip content at
  narrow widths or 200%/400% zoom.

### 6. `ScrollDataOverlay`

- Show deterministic mock rows in a keyboard-scrollable viewport labeled with
  `role="region"` and `aria-label`. Overlay a fictional campaign card with an
  illustration and a link to sample details inside the demo. Place it in an
  isolated sticky or absolute overlay layer; its state changes must not move
  rows, the card boundary, or surrounding content.
- Observe a top sentinel inside the viewport using `IntersectionObserver` with
  the viewport as its root. Collapse the expanded card when the sentinel leaves
  view as the user scrolls down; expand it when the sentinel returns at the top.
  Do not use a `scroll` listener to drive the effect.
- Allow the user to collapse the expanded card and expand the collapsed pill by
  pointer or keyboard. Keep manual state until the sentinel next crosses the
  viewport boundary. Use labeled controls with visible focus; defer an automatic
  collapse while focus remains inside the card content, and apply it when focus
  leaves the overlay unless a later crossing or manual action supersedes it.
- Keep mock rows and overlay actions usable without motion. Animate only
  `transform` and `opacity`; switch immediately under reduced motion. If
  `IntersectionObserver` is unavailable, keep the card expanded initially,
  explain that automatic collapse is unavailable, and retain manual controls.

## Acceptance criteria

- [ ] Six cards are individually labeled and link to their approved route slugs.
- [ ] Nested interactive controls have independent hit targets and do not
      trigger the card link; focus can enter and leave each card without a trap.
- [ ] Combobox keyboard flows, pills, density mode, empty results, and announcement behavior pass manual keyboard/screen-reader checks.
- [ ] Tactile state covers instant/pending/delayed/error/retry, prevents duplicate activation, and reports busy status.
- [ ] Stepper validation, review/edit, mock success/error/retry, keyboard
      navigation, focus outcome, accessible state, and reduced motion are verified.
- [ ] Token preview uses live theme values, reports the correct normal-text
      contrast result, and supports copy success and failure with announcements.
- [ ] Density selection works by keyboard and pointer; all modes preserve
      content and leave the card boundary and surrounding content stationary.
- [ ] Overlay sentinel, manual controls, keyboard access, stable layout, and
      reduced-motion behavior are verified.
- [ ] Matching view-transition names are coordinated with the teardown stage; standard links work with motion disabled/unsupported.
- [ ] No heavy animation or UI package is added. Lint, typecheck, and build pass.
