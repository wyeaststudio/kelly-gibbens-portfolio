# Portfolio SDD Operator Guide

Follow the repository-root [AGENTS.md](../AGENTS.md) as the always-on project constitution. Use these focused specifications as Copilot Chat attachments. Keep the master architecture and docs gate attached to every implementation task; attach one scope spec at a time unless the task explicitly spans scopes.

## Which spec to attach

| Work item / phase | Attach |
| --- | --- |
| Any implementation, review, or handoff | `00-master-architecture.md` + `01-docs-and-standards.md` |
| Typed structured content and Markdown teardown narratives | `02-agent-hybrid-content.md` |
| Figma MCP extraction, design tokens, print styles | `03-agent-figma-ui-tokens.md` |
| Global System / Light / Dark theme control | `13-agent-theme-control.md` |
| Telemetry HUD and CMYK hero | `04-agent-hero-components.md` |
| Bento cards and four interactive demos | `05-agent-bento-sandboxes.md` |
| Integrated accessibility, print, motion, Lighthouse audit | `06-agent-qa-accessibility.md` |
| Copy and voice pass | `07-voice-and-tone.md` |
| Phase routing, model tiers, token budgets | `08-agent-orchestration.md` |
| Motion curves and reduced-motion behavior | `09-motion-choreography.md` |
| Metadata, OG cards, sitemap, robots | `10-seo-and-og-cards.md` |
| Not-found, failures, and responsive edge cases | `11-empty-error-and-edge-states.md` |
| EARS acceptance criteria and QA translation | `12-acceptance-criteria-ears.md` |
| `/patterns/[slug]`, career timeline, skills, footer integration | `00-master-architecture.md` + `01-docs-and-standards.md` + the relevant `02`–`05` contract(s); ask the operator to scope any work not explicitly covered by an agent spec. |

Suggested execution: standards → Figma/content contracts → theme control → hero → About → Bento → copy/voice → route/content integration → QA. Content and Figma work may run independently after their prerequisites are available. QA runs only against an integrated build. The motion, SEO, edge-state, and EARS specs add cross-cutting acceptance detail to the phases routed by `08-agent-orchestration.md`; they do not authorize work outside the active phase.

## Before starting

1. Confirm the workspace root and read `specs.md`.
2. Check `package.json` and `package-lock.json` for exact installed versions.
3. Verify official, version-specific documentation for Next.js App Router, Tailwind CSS, build-time content loading, and View Transitions.
4. Do not install a dependency unless it is named in the assigned spec; stop and ask first.
5. Do only the assigned scope; report missing content, Figma access, or unresolved source facts rather than inventing inputs.

## Three-line Agent Handoff

```text
Read #specs/00-master-architecture.md and #specs/0X-agent-<scope>.md.
Check package.json/package-lock.json and verify official version-specific docs before writing code.
Do not install third-party dependencies not listed in the assigned spec; stop and ask first.
```

## Folder index

- [Repository Constitution](../AGENTS.md)
- [00 — Master Architecture](./00-master-architecture.md)
- [01 — Docs and Standards](./01-docs-and-standards.md)
- [02 — Hybrid Content Data Agent](./02-agent-hybrid-content.md)
- [03 — Figma UI Tokens Agent](./03-agent-figma-ui-tokens.md)
- [04 — Hero Components Agent](./04-agent-hero-components.md)
- [05 — Bento Sandboxes Agent](./05-agent-bento-sandboxes.md)
- [06 — QA & Accessibility Agent](./06-agent-qa-accessibility.md)
- [07 — Voice & Tone](./07-voice-and-tone.md)
- [08 — Agent Orchestration](./08-agent-orchestration.md)
- [09 — Motion Choreography](./09-motion-choreography.md)
- [10 — SEO & OG Cards](./10-seo-and-og-cards.md)
- [11 — Empty, Error & Edge States](./11-empty-error-and-edge-states.md)
- [12 — EARS Acceptance Criteria](./12-acceptance-criteria-ears.md)
- [13 — Theme Control Agent](./13-agent-theme-control.md)
