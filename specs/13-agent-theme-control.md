# Agent Spec 13 — Global Theme Control

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for
> accessibility, documentation-first, and scope requirements.

## Mission and hard scope

Add a global, accessible **System / Light / Dark** selector to the site header.
System is the default and follows the operating-system color preference. An
explicit Light or Dark selection applies immediately and lasts only for the
current browser session, including reloads. A new session starts in System mode.
Present the choices as icons in Light / System / Dark order in a liquid-glass
control, with no visible text label. Retain accessible names for the control
and each choice.

Implement only the theme control and its connection to the existing semantic
theme tokens. Do not redesign the header, invent colors, or modify unrelated
page interactions.

## Required behavior

- Make the labeled three-choice control available on the home page and public
  pattern routes.
- Default to System using `prefers-color-scheme`. While System is selected,
  follow changes to the operating-system preference.
- Apply an explicit Light or Dark selection immediately and keep it for the
  current browser session, including reloads. Store the override in
  `sessionStorage`; do not save it in `localStorage`, a cookie, a user profile,
  or any cross-session store. Selecting System clears the override.
- Use the existing Light/Dark semantic tokens. Do not introduce one-off colors
  or reduce contrast in either theme.
- Keep the selection and rendered theme consistent across in-app navigation and
  reloads. Avoid a visible flash of the wrong theme while restoring the
  current-session choice. Restore it with a synchronous inline script in the
  root layout's `<head>`, without waiting for Next.js client bundles.
- Exclude the theme-control header from printing using `data-print-hidden`.
- Preserve `forced-colors` behavior and do not make theme selection depend on
  motion or animation.

## Accessibility and architecture

- Expose the control as a labeled, keyboard-operable choice with its selected
  value available to assistive technology. Keep focus visible and touch targets
  usable.
- The default System theme must work from CSS without requiring client
  interaction. Keep browser-dependent state in the smallest client component;
  leave the layout and page content as Server Components.
- Respect the repository's WCAG 2.1 AA, reduced-motion, and semantic-token
  requirements. Do not add a dependency.

## Files and coordination

- Coordinate the control with the global header in `app/layout.tsx`.
- Use `styles/globals.css` theme tokens; change them only if the existing
  System/Light/Dark mapping cannot support this behavior.
- Keep any interactive component isolated to its own small module and coordinate
  its composition with the page/layout owner.

## Acceptance criteria

- [ ] System mode matches `prefers-color-scheme` on first render and updates
      when the OS preference changes.
- [ ] Light and Dark selections apply immediately and remain active through
      in-app navigation and reloads in the current session.
- [ ] A new session returns to System mode; no manual choice persists across
      sessions.
- [ ] The control is usable and understandable by keyboard and screen reader,
      with a visible focus indicator.
- [ ] Both schemes preserve WCAG 2.1 AA contrast and forced-colors behavior.
- [ ] No visible incorrect-theme flash occurs when restoring a current-session
      selection.
- [ ] `npm run lint`, `npm run typecheck`, and `npm run build` pass.
