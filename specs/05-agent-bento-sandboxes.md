# Agent Spec 05 — Product UI / Bento Sandboxes

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Mission and hard scope

Build `BentoCard.tsx` and four self-contained, inspectable B2B sandboxes under `components/patterns/`. Deliver realistic high-density interactions that remain usable with keyboard, screen reader, touch, reduced motion, and no animation support.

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
- `components/patterns/ScrollDataOverlay.tsx`
- Local CSS module(s) only when component-local styling is needed.

## Shared interaction contract

- Prefer separate `'use client'` leaves for local interaction. Keep static labels, surrounding page sections, and route shell server-rendered.
- All examples use deterministic local mock data and never call a real backend.
- Use native HTML controls where appropriate, semantic tables, labels, and buttons. Provide visible focus, accessible names, usable touch targets, and `aria-live="polite"` only for meaningful state/result changes.
- No React state updates from pointer/scroll/RAF loops. Use observer threshold callbacks for discrete visibility changes, not a continuous scroll handler.
- Use CSS-only `transform`/`opacity` motion; honor `prefers-reduced-motion`. Motion is never required for state comprehension or task completion.

## Bento cards and route transition contract

- Each card has a concise title, problem statement, demo, and real link to its canonical `/patterns/[slug]` route.
- Nested controls inside a card must have independent, usable hit targets.
  Activating a child control must not unexpectedly activate the surrounding
  route link. Check pointer, touch, and keyboard behavior, and ensure the card
  does not create a focus trap.
- Use a stable unique shared-element name for each card/stage pair. Keep the card anchor and destination stage names identical, unique per simultaneously rendered element, and deterministic from the pattern slug.
- Preserve normal Next `<Link>` navigation/fallback. Do not replace links with a custom history implementation or assume browser animation support.
- Before selecting the exact mechanism, verify Next.js 16.5.3/React 19.3.1 documentation for App Router View Transitions (`<ViewTransition>` if appropriate) and the native CSS/Browser View Transitions API. The requested visual contract is a matching `view-transition-name`; use a supported mechanism, not an outdated experimental flag.
- Coordinate the exact slug/name mapping with the route integration owner. Do not add `view-transition-name` broadly to every card, causing duplicate names.

## Sandbox behavior

### 1. `MultiFilterCombobox`

- Provide a dense, deterministic mock table with instant local filtering, multi-select options, removable selected pills, and a **Comfortable / Compact** density toggle.
- Use a coherent combobox/listbox pattern with `aria-expanded`, `aria-controls`, active descendant/highlight, selected state, and announced result count. Keep IDs unique and popup labels programmatically connected.
- `ArrowUp`/`ArrowDown` navigate options; `Enter` or `Space` selects; `Escape` closes without clearing the query unless explicitly requested; `Tab` follows normal document order. Do not trap focus or steal browser shortcuts.
- Announce only meaningful result updates. Ensure no-results, selected, and clear-filter states are understandable without color.

### 2. `TactileStateMachine`

- Demonstrate idle, pending, success, and recoverable error for an action. A labeled latency selector provides **Instant**, **800ms**, and **Error** modes.
- Set `aria-busy="true"` on the affected region only while pending; provide a concise `aria-live="polite"` status. Disable duplicate requests while pending and provide an explicit retry/reset path.
- Use a CSS spring-press effect on the button/card via transform, with reduced-motion behavior and no dependency.

### 3. `DirectionalStepper`

- Implement **Back**/**Next**, clickable completed nodes, current/completed/upcoming semantics, a `scaleX` rail, and SVG checkmark state.
- Support `ArrowLeft`/`ArrowRight` only when focus is within the stepper and only when the focused context is not an input/editable control. Preserve normal `Tab` sequence.
- Document a consistent focus strategy on step changes: either focus the new step heading or keep focus on the activated control and announce the new step. Do not cause unexplained focus loss.
- Motion may animate the rail/check, but the state must be visible and correct with reduced motion.

### 4. `ScrollDataOverlay`

- Provide a keyboard-reachable, labeled scroll region containing a semantic mini data table and contextual action bar.
- Use an `IntersectionObserver` sentinel to toggle expanded/collapsed action presentation at defined thresholds. Do not add a per-scroll React event loop.
- Achieve zero CLS by reserving the action-bar footprint or overlaying a compact state without changing document flow. Essential controls remain reachable when `IntersectionObserver` is unavailable.
- Avoid nested scroll traps; ensure keyboard users can focus and scroll the table region.

## Acceptance criteria

- [ ] Four cards are individually labeled and link to their approved route slugs.
- [ ] Nested interactive controls have independent hit targets and do not
      trigger the card link; focus can enter and leave each card without a trap.
- [ ] Combobox keyboard flows, pills, density mode, empty results, and announcement behavior pass manual keyboard/screen-reader checks.
- [ ] Tactile state covers instant/pending/delayed/error/retry, prevents duplicate activation, and reports busy status.
- [ ] Stepper keyboard directions, completed-node navigation, focus outcome, accessible state, and reduced motion are verified.
- [ ] Overlay collapse is observer-driven, preserves layout, and has a feature fallback.
- [ ] Matching view-transition names are coordinated with the teardown stage; standard links work with motion disabled/unsupported.
- [ ] No heavy animation or UI package is added. Lint, typecheck, and build pass.
