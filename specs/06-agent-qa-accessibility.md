# Agent Spec 06 — QA and Accessibility Audit

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Mission and hard scope

Accessibility is a top-level product and release requirement, not a final
polish pass. Audit the integrated site against its documented behavior and WCAG
2.1 AA. Produce a concise, reproducible report with routes, environment,
evidence, failures, and owner/action for each issue.

**Audit only. Do not silently rewrite components, tokens, route behavior, or schemas.** If a defect needs code changes, report a minimal reproduction and request a scoped fix or explicit authorization.

## Required preflight

1. Read `package.json` and `package-lock.json` for exact installed versions before choosing checks or writing test code. Current snapshot: Next `16.5.3`, React `19.3.1`, Tailwind `4.3.3`, and TypeScript `5.9.3`.
2. Verify current official docs for Next.js App Router, Tailwind CSS, build-time content loading, and the View Transitions API. Also verify current WCAG/ARIA guidance and the documentation for every browser/test API used.
3. Do not install any third-party dependency not listed in this spec. Playwright, axe, Lighthouse CLI, and other test packages are not currently installed; stop and ask before adding any. Use available project scripts/browser tooling and clearly mark unavailable checks.

## Routes and baseline checks

- Test `/`, at least one valid `/patterns/[slug]`, and an unknown pattern slug.
- Confirm production build imports and validates the local
  `content/data/portfolio.ts` content graph; missing/duplicate slugs, mismatched
  component keys, invalid provenance, and missing or
  orphaned Markdown bodies must fail. Before launch, run
  `PORTFOLIO_LAUNCH_CHECK=1 npm run build`; unresolved required `[TODO]`
  values must fail.
- Record browser/version, viewport, color scheme, reduced-motion setting, and production/development build.
- Verify the System / Light / Dark selector with keyboard and screen reader: System follows the OS preference, Light/Dark choices apply on every public route and survive reloads in the current session, and a new session returns to System.
- Run existing checks: `npm run lint` (`eslint .`), `tsc --noEmit`, and
  `npm run build`.
- Verify the home page contains exactly one page-level `<h1>`, a skip link that moves to `#main-content`, semantic landmarks, correct headings, descriptive metadata, and no horizontal overflow at narrow widths/zoom.

## Browser compatibility and fallback verification

- Unless a feature spec requires a narrower matrix, test the latest stable desktop Chrome, Edge, Firefox, and Safari, plus Safari on iOS and Chrome on Android when those environments are available. Record exact browser/device versions; mark unavailable combinations untested rather than implying universal support.
- For every optional CSS or JavaScript capability used, verify both its enhanced behavior and the fallback when the capability is unavailable or disabled. Include View Transitions, `color-gamut: p3`, and blend-mode enhancements where used.
- Confirm fallback behavior preserves semantic content, contrast, keyboard operation, and task completion without uncaught errors. A feature-detection check alone does not prove the fallback is usable.
- Report partial support and browser-specific defects with a reproduction and affected browser/version. Do not add a polyfill or remove a target browser from the matrix without operator approval.

## WCAG 2.1 AA visual and semantic audit

- Check text and non-text contrast in Light and Dark schemes and focus contrast/visibility. Verify token values rather than assuming the theme is accessible.
- Check native labels, accessible names, table captions/headers, dialog/listbox states, expanded/selected/disabled/busy states, and meaningful alt text.
- Check 200% and 400% zoom, keyboard-only use, touch target usability, forced-colors where available, and reflow at mobile width.
- Verify visible `:focus-visible` rings and that sticky/overlay content does not obscure focused elements or reading content.
- Check that nested interactive hit targets in every Bento card are independently
  operable and do not trigger the enclosing link; verify keyboard focus can
  enter and leave without a focus trap.
- Confirm error and empty states are understandable without color or animation.

## Keyboard interaction maps

Test and record the expected/actual key behavior for:

- Skip link and normal page navigation: `Tab`, `Shift+Tab`, `Enter`.
- Combobox: `ArrowUp`/`ArrowDown`, `Enter`, Space for text entry, `Escape`, `Tab`, clear/remove pill actions.
- Latency selector/action: native radio/select/button behavior, no duplicate execution while pending.
- Stepper: `Back`, `Next`, completed-node activation, `ArrowLeft`/`ArrowRight` within component scope, and post-step focus destination.
- Token inspector: theme preview, variable copy, and success/failure feedback.
- Density switcher: segmented selection and stable card bounds.
- Scroll data overlay: keyboard scrolling, collapse/expand, and visible focus.
- Static PDF: direct activation of `/Kelly_Gibbens_Resume.pdf`.
- Print trigger: `Cmd+P` / `Ctrl+P` clean print-only resume content.
- Teardown route: back link, demo controls, shortcut-table content, browser Back and direct URL navigation.

Do not expect custom arrow-key handling to intercept keystrokes while focus is in editable fields.

## Screen-reader and live-region assertions

- Exercise representative flows with VoiceOver/Safari or another available screen reader; record exact environment and limitations.
- Verify current/selected/expanded/busy states are announced and accessible names make each control’s purpose clear.
- `aria-live="polite"` should announce meaningful filter-result changes, step changes (if focus does not move), and async pending/success/error—not frame-by-frame telemetry, pointer motion, or CSS animation.
- Confirm live-region updates are not duplicated, stale, overly verbose, or triggered by every scroll event.
- Validate logical reading order and table semantics in both compact/comfortable density modes.

## Motion, browser APIs, and View Transitions

- Emulate `prefers-reduced-motion: reduce`; verify parallax is disabled/simplified, CSS motion is removed or nonessential, and all state remains understandable.
- Test a fine-pointer interaction and coarse-pointer/touch fallback for CMYK plates.
- Check telemetry pause/cleanup when hidden/offscreen and ensure it does not update React state each frame.
- Test Bento-to-teardown transition with support enabled and disabled. Ensure the normal link/navigation still works and there are no duplicate shared-element names or motion-dependent content.

## Print verification

- Open print preview for the resume with realistic, verified typed experience
  and site settings data.
- Confirm one black-and-white page at readable text size, correct dates/order, no navigation/telemetry/interactive UI, and no clipped or orphaned role content.
- Verify the print action opens the browser dialog; do not assert that it directly downloads a PDF.
- If no experience records exist, report the content blocker rather than inventing data or claiming the resume passed.

## Final pre-launch UX walkthrough — operator gate

Complete this owner-led walkthrough after implementation and QA findings have been addressed, against the final integrated release candidate and before go-live. It is a task-based first-visit review, not a claim of research with recruited users. The operator performs it; the QA agent may prepare the build and capture findings but must not sign off on the operator's behalf.

Start from a clean browser state at the home route. Use the production build. Run tasks 1–7 at both a desktop and narrow mobile viewport; run the print-preview task at desktop. Do not consult implementation notes while performing the tasks or give yourself directions about where controls are. Record the browser, viewport, task outcome, points of hesitation, unclear language or feedback, and any recovery needed.

Attempt each task without coaching:

1. From the opening screen, explain what Kelly does and what kind of work the portfolio presents.
2. Use the filterable table to narrow its contents and change its density.
3. Trigger the tactile control in delayed mode, then identify what happens in its error mode.
4. Advance the stepper and return to a completed step.
5. Compare and copy a token, change the record density, and use the scroll data overlay.
6. Choose a Bento example, open its full teardown, understand its stated trade-off, and return to the home page.
7. Find relevant career experience and skills, and explain why one item is relevant to a senior design-engineering role.
8. Open the resume print view and confirm it presents the intended resume content.

For each task, record **complete**, **blocked**, or **unclear**, plus the observable evidence. Note where the interface required guessing, where labels or state feedback did not match the result, whether navigation had an obvious recovery path, and any layout or interaction that became difficult on the narrow viewport. Do not invent numeric usability scores or imply that an owner walkthrough represents broader user research.

A task blocked by a defect is a launch blocker and cannot be waived. The same applies when a defect makes core content or navigation materially misleading or unusable, or prevents keyboard or assistive-technology users from accessing a core task. Fix the issue and re-test the affected tasks before launch.

A high-impact finding may be deferred only when no core task is blocked and a clear, accessible workaround preserves the intended outcome. The operator must record the finding, its impact, the workaround or mitigation, the reason for deferral, an owner, and a follow-up. Minor polish findings may be recorded for later. The operator makes the final launch decision after these non-waivable blockers are cleared.

## Lighthouse target and performance evidence

- Run Lighthouse against a production build in a documented, stable environment. Target **100/100 separately** for Performance, Accessibility, Best Practices, and SEO; report actual category scores, route, device profile, and any throttling/configuration.
- Audit `/` and representative `/patterns/[slug]`; do not claim site-wide success from one route.
- Investigate regressions in client JavaScript, font loading, image dimensions, render-blocking CSS, hydration/console errors, CLS from collapsing UI, long tasks, or missing metadata.
- Use no heavy animation libraries and verify no pointer/scroll/RAF React render loops.
- A score is environment-specific evidence, not a guarantee. If a score is below 100 or the tool is unavailable, report the result and next action; never fabricate a pass.

## Report format

1. **Environment and commands** (exact versions, browser, route, viewport, color/motion settings).
2. **Pass/fail summary** (WCAG, keyboard, screen reader, motion, print, Lighthouse).
3. **Findings**, ordered by severity, each with reproduction, expected/actual behavior, affected route/component, and evidence.
4. **Unrun checks and blockers**, including any dependency/tool approval needed.
5. **Owner UX walkthrough** (viewport/browser, task outcomes, hesitation or recovery observations, finding dispositions, and operator's launch decision).
6. **No code changes** unless the operator explicitly expands the audit scope.
