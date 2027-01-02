# Agent Spec 05 — Product UI / Bento Sandboxes

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Mission and hard scope

Build `ShowcaseCard.tsx` and four self-contained, inspectable sandboxes under
`components/patterns/` and `components/bento/`. Deliver realistic interactions
that remain usable with keyboard, screen reader, touch, reduced motion, and no
animation support.

**Do not edit local content contracts/loaders, `styles/globals.css`, print CSS, hero components, or the `/patterns/[slug]` route page.** Provide the route owner with the transition-name contract; do not create a duplicate route implementation.

## Required preflight

1. Read `package.json` and `package-lock.json` for exact installed versions before writing code. Current snapshot: Next `16.5.3`, React `19.3.1`, Tailwind `4.3.3`.
2. Verify current official docs for Next.js App Router, Tailwind CSS, local content loading, and the View Transitions API. Verify the current Next/React route-transition API and browser support against these exact versions before implementation.
3. Do not install any third-party dependency not listed in this spec. No new package is authorized; stop and ask before adding one.

## Files in scope

- `components/patterns/ShowcaseCard.tsx`
- `components/patterns/MasonryGrid.tsx`
- `components/patterns/MultiFilterCombobox.tsx`
- `components/patterns/SelectCards.tsx`
- `components/patterns/DirectionalStepper.tsx`
- `components/bento/ScrollDataOverlay.tsx`
- Local CSS module(s) only when component-local styling is needed.

## Shared interaction contract

- Prefer separate `'use client'` leaves for local interaction. Keep static labels, surrounding page sections, and route shell server-rendered.
- Use deterministic local data where a demo needs sample content.
- Use native HTML controls where appropriate, semantic tables, labels, and buttons. Provide visible focus, accessible names, usable touch targets, and `aria-live="polite"` only for meaningful state/result changes.
- No React state updates from pointer/scroll/RAF loops.
- Use CSS-only `transform`/`opacity` motion; honor `prefers-reduced-motion`. Motion is never required for state comprehension or task completion.

## Showcase cards and route transition contract

- Arrange four cards in one column on mobile and two independent columns on
  tablet and desktop, filled in order so focus order matches the layout.
  Opening a card moves only the cards below it in the same column.
- Each card starts collapsed, showing its title, problem statement, a
  disclosure for the demo, and an icon link in the top corner to its canonical
  `/patterns/[slug]` route. The disclosure is a native `<details>`; any number
  can be open. While a card is closed, clicking anywhere on it opens it.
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
- Coordinate the `scroll-data-overlay` slug with the route owner.

## Sandbox behavior

### 1. `MultiFilterCombobox`

- Provide a deterministic table of fictional users with online/offline status.
  Search names and filter by role and status; selections within one category
  match any selected value, while categories combine. Include removable selected
  pills and a **Comfortable / Compact** density toggle.
- Use a coherent combobox/listbox pattern with `aria-expanded`, `aria-controls`, active descendant/highlight, selected state, and announced result count. Keep IDs unique and popup labels programmatically connected.
- `ArrowUp`/`ArrowDown` navigate options; `Enter` selects; `Escape` closes without clearing the query unless explicitly requested; `Tab` follows normal document order. Space remains available for text entry. Do not trap focus or steal browser shortcuts.
- Announce only meaningful result updates. Ensure no-results, selected, and clear-filter states are understandable without color.

### 2. `SelectCards`

- Offer four fictional workspace add-ons as selectable cards, with a **Single /
  Multiple** selection toggle and a **Full / Condensed** card size toggle.
- Use native radio inputs in single mode and checkboxes in multiple mode, with
  the whole card as the label. Switching to single keeps the most recent pick.
- Every card is its own `Tab` stop, and `Enter` or `Space` picks it. Card radios
  share no `name`, so they expose their position with `aria-posinset` and
  `aria-setsize`.
- Full cards show an icon, title, and description. Condensed cards stack and
  show only the control and title.
- Announce the current selection politely. Selected state must not depend on
  color alone.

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
- Center each step's number and label. Upcoming steps are faded to 50% until
  they become active; do not print "Current" or "Upcoming" labels.
- Support `ArrowLeft`/`ArrowRight` on step navigation controls without
  overriding arrow keys in form fields or segmented controls. Forward keyboard
  navigation must pass the same validation as Next. Preserve normal `Tab`
  sequence.
- Focus the new step heading on step changes; focus the invalid field when validation blocks progress. Keep focus on Submit during submission status changes.
- An invalid required field gets a `--destructive` border, error copy in
  `--destructive-text`, and a short horizontal shake (300ms) on each failed
  attempt. With reduced motion, there is no shake.
- Back, Next, and Submit lift on hover and press in on click. While submitting,
  a spinner replaces the Submit label. Success and failure each show a toast
  that clears after 5 seconds; the failure toast uses `--destructive` for its
  border and `--destructive-text` for its text. The retry label stays.
- Announce submission status and errors politely; retain focus or move it to
  the status in a documented, predictable way.
- Motion may animate the rail/check, but the state must be visible and correct with reduced motion.

### 4. `ScrollDataOverlay`

- Show deterministic mock rows in a keyboard-scrollable viewport labeled with
  `role="region"` and `aria-label`. Overlay a fictional campaign card with an
  illustration and a link to sample details inside the demo. Place it in an
  isolated sticky or absolute overlay layer; its state changes must not move
  rows, the card boundary, or surrounding content.
- Observe a top sentinel inside the viewport using `IntersectionObserver` with
  the viewport as its root. Collapse the expanded card when the sentinel leaves
  view as the user scrolls down; expand it when the sentinel returns at the top.
  Do not use a `scroll` listener to drive the effect.
- Allow the user to collapse the card by selecting anywhere on it and expand the
  collapsed circle (a `+` only) by pointer or keyboard. The campaign link and a
  labeled dismiss (X) button sit above that target. Keep manual state until the
  sentinel next crosses the viewport boundary. Use visible focus; defer an
  automatic collapse while focus remains inside the card content, and apply it
  when focus leaves the overlay unless a later crossing or manual action
  supersedes it.
- Dismissing fades the card out and moves focus to the feed. It stays dismissed
  until the demo is reset or the page reloads.
- Keep mock rows and overlay actions usable without motion. Animate only
  `clip-path`, `transform`, and `opacity`; switch immediately under reduced
  motion. If `IntersectionObserver` is unavailable, keep the card expanded
  initially, explain that automatic collapse is unavailable, and retain manual
  controls.

## Acceptance criteria

- [ ] Four cards are individually labeled and link to their approved route slugs.
- [ ] Nested interactive controls have independent hit targets and do not
      trigger the card link; focus can enter and leave each card without a trap.
- [ ] Combobox keyboard flows, pills, density mode, empty results, and announcement behavior pass manual keyboard/screen-reader checks.
- [ ] Select cards cover single and multiple selection, the most-recent-pick
      rule, both card sizes, keyboard use, and reduced motion.
- [ ] Stepper validation, review/edit, mock success/error/retry, keyboard
      navigation, focus outcome, accessible state, and reduced motion are verified.
- [ ] Overlay sentinel, manual controls, keyboard access, stable layout, and
      reduced-motion behavior are verified.
- [ ] Matching view-transition names are coordinated with the teardown stage; standard links work with motion disabled/unsupported.
- [ ] No heavy animation or UI package is added. Lint, typecheck, and build pass.
