# Agent Spec 05 — Product UI / Bento Sandboxes

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Mission and hard scope

Build `BentoCard.tsx` and four self-contained, inspectable sandboxes under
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
- `components/bento/AiReviewSandbox.tsx`
- Local CSS module(s) only when component-local styling is needed.

## Shared interaction contract

- Prefer separate `'use client'` leaves for local interaction. Keep static labels, surrounding page sections, and route shell server-rendered.
- The other three examples use deterministic local mock data. The AI review
sandbox uses `app/api/review/route.ts` only for live review requests and
`content/data/portfolio.ts` fixtures for deterministic Replay fallback.
- Use native HTML controls where appropriate, semantic tables, labels, and buttons. Provide visible focus, accessible names, usable touch targets, and `aria-live="polite"` only for meaningful state/result changes.
- No React state updates from pointer/scroll/RAF loops. Keep AI review async
  state updates discrete and outside scroll/pointer listeners.
- Use CSS-only `transform`/`opacity` motion; honor `prefers-reduced-motion`. Motion is never required for state comprehension or task completion.

## Bento cards and route transition contract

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

### 4. `AiReviewSandbox`

- Render a compact split sandbox: a seeded mini UI card with three intentional
  flaws (contrast, token spacing, and focus/ARIA) beside Run Review / Stop and
  a segmented Live / Drop / Error mode control.
- Power live streaming with `app/api/review/route.ts`, Claude or Gemini through
  the Vercel AI SDK, structured output, and a Zod schema. Apply lightweight
  per-IP rate limiting.
  When rate-limited, use deterministic fixture data from `content/data/portfolio.ts`
  and visibly badge the result as `Replay`.
- `Stop` uses `AbortController` and preserves already-streamed findings.
- Hover or keyboard focus on a finding sets `data-active="true"` on its target
  element and shows a one-line token diff.
- `Apply Fix` validates patches through strict Zod allowlisting in
  `lib/reviewSchema.ts`, updates the live preview immediately, and pushes the
  patch onto a `useState` undo stack. Support `Cmd+Z`, `Undo`, and `Reset`.
- Drop and Error modes preserve applied fixes and show an inline
  recovery/retry banner.

## Acceptance criteria

- [ ] Four cards are individually labeled and link to their approved route slugs.
- [ ] Nested interactive controls have independent hit targets and do not
      trigger the card link; focus can enter and leave each card without a trap.
- [ ] Combobox keyboard flows, pills, density mode, empty results, and announcement behavior pass manual keyboard/screen-reader checks.
- [ ] Tactile state covers instant/pending/delayed/error/retry, prevents duplicate activation, and reports busy status.
- [ ] Stepper keyboard directions, completed-node navigation, focus outcome, accessible state, and reduced motion are verified.
- [ ] AI review streaming, Replay fallback, stop preservation, patch validation,
      undo/reset, and Drop/Error recovery all pass keyboard and screen-reader checks.
- [ ] Matching view-transition names are coordinated with the teardown stage; standard links work with motion disabled/unsupported.
- [ ] No heavy animation or UI package is added. Lint, typecheck, and build pass.
