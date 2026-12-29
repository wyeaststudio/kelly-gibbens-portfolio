# Agent Spec 04 — Creative Interaction / Hero

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Mission and hard scope

Build two focused client leaves: `TelemetryHud.tsx` and `CmykPlates.tsx`. They demonstrate instrumentation and print-inspired interaction without compromising the hero’s readability, accessibility, or server-rendered shell.

**Do not edit the page shell, Bento sandboxes, local content data, global design tokens, or print stylesheet.** Consume tokens from `styles/globals.css`; ask the design-system agent/lead if a required token is missing.

## Required preflight

1. Read `package.json` and `package-lock.json` for exact versions before writing code. Current snapshot: Next `16.5.3`, React `19.3.1`, Tailwind `4.3.3`.
2. Verify current official docs for Next.js App Router, Tailwind CSS, build-time content loading, and the View Transitions API. For this scope, verify React Client Component boundaries, Tailwind v4 utility conventions, and browser API behavior.
3. Do not install any third-party dependency not listed in this spec. No new package is needed; stop and ask if one appears necessary.

## Files in scope

- `components/hero/TelemetryHud.tsx`
- `components/hero/CmykPlates.tsx`
- A directly adjacent CSS module only if necessary; prefer existing semantic tokens and keep changes local.

## Shared client/runtime constraints

- Use `'use client'` only on these interactive leaves. Keep parent page and content sections server-rendered.
- No React state updates in `pointermove`, resize/scroll, or `requestAnimationFrame` loops. Store refs, coalesce frame work, and write style variables/text directly through DOM refs.
- Respect `prefers-reduced-motion`, pointer capability, document visibility, and component visibility. Remove listeners, disconnect observers, and cancel pending frames on cleanup.
- Keep content useful when JavaScript, `mix-blend-mode`, or View Transitions are unavailable. Do not use a live region for telemetry or animation frames.

## `TelemetryHud.tsx`

Show tabular monospace values for:

- **Viewport** — current CSS viewport width × height.
- **Breakpoint** — derive from the same values used by Tailwind defaults in the installed version: `base < 640`, `sm ≥ 640`, `md ≥ 768`, `lg ≥ 1024`, `xl ≥ 1280` (confirm before relying on defaults).
- **Color Gamut** — use `matchMedia("(color-gamut: p3)")` to report whether the output device/display matches P3 capability. Do not confuse this with `CSS.supports()` for CSS syntax support.
- **DPR** — current `window.devicePixelRatio`; update on relevant resize/display changes.
- **FPS** — diagnostic only; render a neutral placeholder before sampling, measure only while visible and document-visible, and throttle updates (e.g. update a text ref on a slow interval rather than rendering each frame).

Use `requestAnimationFrame` for measurement scheduling and update refs/DOM/CSS custom properties directly. Cap or pause work when offscreen/hidden. Do not expose rapidly changing values as `aria-live`.

## `CmykPlates.tsx`

- Create four independently addressable C/M/Y/K plates with an accessible static baseline. Isolate the stack with `isolation: isolate` and use `mix-blend-mode: multiply`.
- Include CMYK scroll registration in the hero. Drive the layered halftone
  plates with scroll position and, on fine pointers or touch where applicable,
  bounded pointer offsets. Schedule GPU-only CSS custom-property writes with one
  `requestAnimationFrame`; animate only `transform`, `opacity`, and `clip-path`.
- Do not update React state from scroll, pointer, or animation-frame listeners.
  Store refs and coalesce DOM/style writes directly.
- Disable scroll and spring plate motion under `prefers-reduced-motion: reduce`.
- On fine-pointer input, compute normalized pointer position relative to the hero and use bounded parabolic offsets. Write the plate transform/CSS custom properties directly through a ref inside one scheduled `requestAnimationFrame`; do not call React state from the loop.
- Use `translate3d` for movement. Keep transforms bounded and do not animate layout properties or obscure hero copy.
- On pointer leave, return to rest using a restrained elastic CSS transition. Under reduced motion or coarse pointer, keep the static composition and disable/simplify parallax.
- Maintain text contrast in both color schemes; blend-mode artwork must not sit behind text if contrast cannot be guaranteed.

## Acceptance criteria

- [ ] Telemetry reports the five required values accurately and uses a non-announcing diagnostic presentation.
- [ ] FPS work is throttled and paused when offscreen or the document is hidden; no per-frame React renders.
- [ ] P3 detection checks display capability with the media feature and labels the result accurately.
- [ ] Four plates use `isolation: isolate`, `mix-blend-mode: multiply`, `translate3d`, and a static fallback.
- [ ] Hero scroll and fine-pointer/touch registration are RAF-coalesced and write only GPU-composited properties.
- [ ] Pointer input is RAF-coalesced, bounded, parabolic, and cleaned up; spring settle and reduced-motion behavior are verified.
- [ ] Keyboard users do not need pointer interaction to understand or use hero content.
- [ ] Lint, typecheck, and build pass; provide browser/reduced-motion test evidence.
