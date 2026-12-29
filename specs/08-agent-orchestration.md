# Cost-Aware Agent Orchestration

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Operating principle

Use the least expensive model that can reliably pass the phase gate. Spend deep-reasoning capacity on a bounded hard problem, not on scaffolding, boilerplate, repeated file dumps, or routine checklists. A model tier describes the **role of the model**, not a permanent product name.

Copilot model availability and pricing change. The current examples below were checked against GitHub’s official model list and pricing documentation on **2026-12-26**. Verify Pro+ availability in the VS Code model picker before each phase. Do not assume the model examples, plan access, prices, AI-credit allowance, or API surface remain current.

## Model tiers

| Tier | Model role | Current Copilot Pro+ examples (verify in picker) | Use for |
| --- | --- | --- | --- |
| **Tier 1 — Fast / low-cost** | Lightweight model optimized for speed and routine coding | **GPT-6 Luna**, **Claude Haiku 5.5**, **MAI Code 2 Flash** | Local content contract scaffolding, simple TypeScript interfaces, lint fixes, migration checklists, mechanical/repetitive edits, and test/doc updates after the design is settled. |
| **Tier 2 — Balanced daily driver** | Versatile model with good code quality and moderate reasoning | **GPT-6.1 Terra**, **Claude Sonnet 5.5 or 5.6**, **MAI Code 2** | Standard React components, Tailwind/Figma token mapping, local content queries, print CSS, copy/voice editing, and normal integration work. |
| **Tier 3 — Deep craft / architecture** | Powerful reasoning model for ambiguous, high-consequence interaction or integration problems | **Claude Opus 5.5 or 5.6**, **GPT-6.1 Sol**, **GPT-6.2 Astra** | CMYK parallax/spring behavior, combobox keyboard/state choreography, cross-route View Transitions, and difficult WCAG/focus edge cases. Use only on the narrow problem that needs it. |

These are examples, not a mandate to select a specific provider. GitHub’s model comparison currently classifies GPT-6 Luna as a fast, cost-efficient option, GPT-6.1 Terra as a versatile general coding option, and GPT-6.2 Astra as a long-horizon agentic option. Model availability in the plan, editor, organization policy, and model picker can differ.

### Cost and token guardrails

- Copilot billing is not a fixed “one prompt = one request” cost. Current GitHub documentation describes AI Credits based on model token pricing (input, output, and cached tokens); model/context/reasoning choice changes consumption. Do not hard-code a premium-request multiplier or quote a price from memory.
- Prefer regular/default context and reasoning. Do not select long-context mode, maximum reasoning, or an expensive tier unless the task’s acceptance gate requires it.
- Use these as **soft per-task context/output targets**, not Copilot plan quotas:

  | Tier | Target working context | Target generated output | Iteration guardrail |
  | --- | ---: | ---: | --- |
  | Tier 1 | ≤ 8k input tokens | ≤ 2k output tokens | One bounded pass; at most two targeted corrections. |
  | Tier 2 | ≤ 16k input tokens | ≤ 3k output tokens per pass | One implementation pass plus one or two focused verification/fix passes. |
  | Tier 3 | ≤ 24k input tokens | ≤ 4k output tokens per pass | Plan briefly, solve one hard subproblem, run its gate, then hand off. Do not use the whole context window by default. |

- If the Copilot context meter is available, use it; otherwise treat the targets as rough limits. Count relevant file excerpts, tool output, and conversation history as context. When a task needs more, split by file/behavior or summarize verified facts in a fresh chat.
- Keep responses and patches proportional to the diff. Ask for a focused diff, not an entire regenerated component or document.
- Consult GitHub’s current [supported models](https://docs.github.com/en/copilot/reference/ai-models/supported-models), [model comparison](https://docs.github.com/en/copilot/reference/ai-models/model-comparison), and [models and pricing](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing) pages. Set a Copilot AI Credits budget and stop-usage policy in account billing settings if the operator wants a hard spend cap.

## Phase-by-phase routing

Every phase uses the mandatory documentation-first and dependency rules in `00-master-architecture.md` and `01-docs-and-standards.md`. Attach only those two files, the one active scope spec listed below, and the exact code/design files being edited. Never attach the entire `/specs/` directory.

| Phase | Agent name & role | Minimal attachments | Recommended tier | Token strategy | Completion gate |
| --- | --- | --- | --- | --- | --- |
| **1 — Hybrid Content Data** | **Content Contract Agent** — structured TypeScript types/data, Markdown body pairing, and build-time validation | `#specs/00-master-architecture.md`, `#specs/01-docs-and-standards.md`, `#specs/02-agent-hybrid-content.md`; only `content/data/`, `content/patterns/`, and `lib/content/{types,queries,loader}.ts` | **Tier 1** for type/data scaffolding; **Tier 2** only for unresolved pairing/validation design | Two bounded passes: agree structured types and registry keys, then implement narrative pairing and validation. Target ≤8k context; attach only representative data and Markdown bodies. | `npm run lint && npm run typecheck && npm run build`; verify invalid component keys, missing/duplicate slugs, missing/orphaned bodies, mismatched filename/metadata keys, invalid provenance, and unresolved required placeholders fail. |
| **2 — Figma MCP Tokens & styles** | **Design Systems Agent** — inspect selected Figma variables and map tokens | `#specs/00-master-architecture.md`, `#specs/01-docs-and-standards.md`, `#specs/03-agent-figma-ui-tokens.md`; selected Figma frame/library context and only `styles/globals.css`, `styles/print.css` (layout only if explicitly needed) | **Tier 2** | Iterative MCP inspection and token mapping; attach selected frames/variables, not the whole Figma file. Target ≤12k context; group variables by semantic role and report unresolved mappings instead of guessing. | `npm run lint && npm run typecheck && npm run build`; compare Light/Dark tokens to selected Figma variables and inspect a realistic one-page black-and-white print preview. |
| **3 — Theme Control** | **Theme UI Agent** — add the global System / Light / Dark selector | `#specs/00-master-architecture.md`, `#specs/01-docs-and-standards.md`, `#specs/03-agent-figma-ui-tokens.md`, `#specs/13-agent-theme-control.md`; `app/layout.tsx`, `styles/globals.css`, and the exact theme-control component | **Tier 2** | Keep the System theme CSS-driven and put session-only browser state in the smallest client leaf. Target ≤8k context; do not add dependencies or cross-session persistence. | `npm run lint && npm run typecheck && npm run build`; verify System follows OS changes, Light/Dark selection works on all public routes and survives reloads only in the current session, then resets to System in a new session. Check keyboard, screen reader, contrast, forced colors, and no theme flash. |
| **4 — Hero** | **Creative Interaction Agent** — telemetry and CMYK plates | `#specs/00-master-architecture.md`, `#specs/01-docs-and-standards.md`, `#specs/04-agent-hero-components.md`; `app/page.tsx`, `styles/globals.css`, and only `components/hero/*` files | **Tier 2** for the HUD and component shell; escalate only CMYK pointer/spring math to **Tier 3** | Split telemetry and plate interaction into separate bounded tasks. Tier 2 target ≤12k context; Tier 3 escalation includes only the relevant component, token excerpts, and reproduction/measurements. | `npm run lint && npm run typecheck && npm run build`; manually verify P3/DPR/viewport values, hidden/offscreen FPS pause, RAF cleanup, fine/coarse pointer behavior, and reduced motion. |
| **5 — About section** | **Content/UI Agent** — add the approved resume-derived narrative between Hero and Bento | `#specs/00-master-architecture.md`, `#specs/01-docs-and-standards.md`, `#specs/07-voice-and-tone.md`; `specs.md`, `app/page.tsx`, and the exact About component/styles if they exist | **Tier 1** for static copy integration; **Tier 2** only for resolving an established layout contract | Use the approved copy as-is and keep the section server-rendered. Target ≤8k context; do not add a client runtime, new visual assets, or unsupported copy. | `npm run lint && npm run typecheck && npm run build`; verify Hero → About → Bento order, approved copy, semantic heading structure, responsive reflow, and visible focus if the section contains links. |
| **6 — 2×2 B2B Bento Grid** | **Product UI Agent** — cards, four sandboxes, keyboard behavior | `#specs/00-master-architecture.md`, `#specs/01-docs-and-standards.md`, `#specs/05-agent-bento-sandboxes.md`; the exact `components/patterns/*` files, relevant `app/page.tsx` call site, and relevant token excerpts | **Tier 2** for card/table/observer implementation; **Tier 3** only for combobox and stepper keyboard/focus choreography when subtle state interactions require it | Implement/test one sandbox at a time. Keep each Tier 2 task ≤16k context; isolate any Tier 3 question to the keyboard/state matrix and one component, then return to Tier 2 for straightforward implementation. | `npm run lint && npm run typecheck && npm run build`; keyboard-check combobox, latency states, stepper arrows/focus, and observer fallback; confirm collapsing action bar causes no layout shift and each card has a real route link. |
| **7 — Copy & Voice Pass** | **Content/Voice Editor** — polish copy without inventing facts | `#specs/00-master-architecture.md`, `#specs/01-docs-and-standards.md`, `#specs/07-voice-and-tone.md`; attach only the exact content/component files being edited | **Tier 2** | Draft/edit by section, not by whole site. Target ≤8k context and ≤2k output; supply verified source facts and ask for missing claims rather than prompting the model to fill them. | `npm run lint && npm run typecheck && npm run build`; run all five checks in `07-voice-and-tone.md` on every changed copy block and confirm career claims against verified source data. |
| **8 — `/patterns/[slug]` route & View Transitions** | **Route Integration Agent** — teardown page, live stage, content layout, shared-element navigation | `#specs/00-master-architecture.md`, `#specs/01-docs-and-standards.md`; use `#specs/05-agent-bento-sandboxes.md` only for the Bento transition-name contract. Attach the relevant route, Bento card, `lib/content/` lookups, and token files. The route requirements currently live in `specs.md` and `00`; there is no dedicated Phase 8 agent spec. | **Tier 2** for route/data/layout assembly; **Tier 3** for the shared-element morph or browser/React transition integration | Separate server-rendered route/content work from the motion experiment. Target ≤16k for Tier 2; if the transition API is ambiguous, start a fresh Tier 3 chat with only the two endpoint components, exact package versions, verified docs, and a minimal reproduction. | `npm run lint && npm run typecheck && npm run build`; direct-load valid and invalid slugs, use browser Back, confirm standard navigation works without animation, and test transition support plus reduced-motion behavior. |
| **9 — QA, Accessibility & Lighthouse** | **QA/A11y Auditor** — assess integrated behavior and report issues | `#specs/00-master-architecture.md`, `#specs/01-docs-and-standards.md`, `#specs/06-agent-qa-accessibility.md`; attach test output, relevant route/components, and screenshots/recordings only for findings | **Tier 1** for repetitive checklist execution and report formatting; **Tier 2** for interpreting interaction/a11y findings; escalate a difficult WCAG/focus issue to **Tier 3** | Run checks in small groups and keep evidence concise. Target ≤12k context; pass only the failing route/component and exact browser result to an escalation chat. Do not paste the entire test log when a focused excerpt is sufficient. | `npm run lint && npm run typecheck && npm run build`, then audit `/` and a representative teardown with available browser/Lighthouse tooling. Record actual scores for all four categories, keyboard/screen-reader/motion/print results, and unrun checks. Resolve accessibility blockers before sign-off; a Lighthouse score does not replace functional, keyboard, screen-reader, and reflow evidence. After findings are addressed, the operator completes the final UX walkthrough defined in `06` and records the launch decision. No score is assumed or fabricated. |

`npm run test` is not currently defined in `package.json`. Do not claim it ran or add a test framework without approval. If an agent adds tests using an explicitly approved tool, document the exact command in that phase’s handoff.

## Mandatory token-preservation rules

Every agent must follow these rules, including agents using a high-tier model:

1. **Fresh chat per phase.** Start a new Copilot Chat when switching specs. Carry forward only a short handoff with verified decisions, changed paths, outstanding questions, and the gate result; do not pay to replay stale phase history.
2. **Minimal context.** Attach `#specs/00-master-architecture.md`, `#specs/01-docs-and-standards.md`, the single active scope spec, and exact files being edited. Add a related contract only when that specific interface is required (as in Phase 8’s transition-name contract).
3. **Diff-only edits.** Request a targeted patch or specific changed lines when tweaking a component. Never regenerate whole files for a small correction.
4. **No speculative refactoring.** Do not “clean up,” reformat, rename, or alter files outside assigned phase ownership. Preserve unrelated working-tree changes.
5. **Keep a human in the loop.** If a missing or conflicting choice affects product behavior, design direction, copy claims, architecture, dependencies, or scope, summarize what is known, ask the operator, and wait. You may recommend an option with its trade-offs; do not implement an unresolved guess as if it were approved.
6. **Independent review before push.** Before any PR-bound push, a separate agent that did not author the changes reviews the complete candidate diff. The author dispositions findings with that reviewer, applies agreed fixes, reruns relevant checks, and records reviewer confirmation for significant agreed fixes. If a consequential disagreement remains, ask the operator and record the decision; it resolves that disagreement even if the reviewer still dissents. Do not push until any action required by the decision and all other review and check requirements are complete.
7. **GitHub final check is operator-triggered.** Copilot's GitHub-side final review/check happens only at the operator's request and is separate from, not a substitute for, the independent pre-push review.
8. **One acceptance gate at a time.** Use the smallest command/check that proves the current requirement; do not rerun or attach broad logs unless the failure requires it.
9. **Summarize, then prune.** At phase close, record changed paths, checks, evidence, and blockers in a brief handoff. The next phase starts with that summary, not the previous full transcript.

## Escalation protocol

### Move up to Tier 3 only when

- A Tier 2 agent has made **two focused attempts** on the same component and `tsc`, the required keyboard/a11y behavior, or the relevant acceptance check still fails for a non-trivial reason.
- A transition or animation causes persistent layout shift, jank, focus loss, or broken fallback after one measured Tier 2 diagnosis.
- The root cause spans interacting state machines, browser/React transition boundaries, focus management, or a subtle WCAG requirement that cannot be resolved with a local change.
- The problem needs an architectural trade-off, not simply more code output.

Before escalation, provide the exact failure, expected behavior, minimal reproduction, relevant files, installed versions, and what the prior attempts ruled out. Do not transfer an entire chat history.

### Move back down after the hard part is solved

- Once the API/behavior contract and approach are agreed, use Tier 2 for component implementation and Tier 1 for repetitive test cases, copy updates, documentation, prop plumbing, and small lint fixes.
- Do not keep Tier 3 selected for routine verification or repetitive edits. If an implementation remains unclear, stop and ask rather than oscillating models without new evidence.

## Parallelization map

Parallel chats are useful only when each owns disjoint files and has stable inputs. Create separate chats and coordinate file ownership before starting.

| Work | Parallel? | Conditions |
| --- | --- | --- |
| Phase 1 hybrid content + Phase 2 Figma tokens + Phase 7 copy drafting | **Yes, conditionally** | Content owns `content/data/`, `content/patterns/`, and `lib/content/`; Figma owns `styles/`; copy agent drafts in an isolated source/document or makes no shared component edits. If copy changes the same content record/body, serialize that change. |
| Phase 3 Theme control + Phase 4 Hero + Phase 5 About + Phase 6 Bento | **Yes, with file ownership** | After Phase 2 tokens are stable, Theme Control owns the global selector/session behavior, Hero owns `components/hero/`, About owns its exact section/component and approved copy, and Bento owns `components/patterns/`. App page composition, shared tokens, route files, and package manifests each have one owner; avoid simultaneous edits to those. |
| Phase 7 copy pass + Phase 4/5/6 implementation | **Drafting only** | Voice editor may prepare copy in an isolated handoff. Do not have it edit a component while the UI agent owns that file. Integrate copy after the component interface is stable. |
| Phase 8 route integration + Phase 1/6 | **No** | The route depends on typed content queries, validated Markdown pairing, and Bento shared-element names. Wait for both contracts and components, then integrate serially. |
| Phase 9 QA + implementation phases | **No for final sign-off** | QA can prepare its checklist early, but final verification must run against the integrated build after code changes stop. Any fix returns to its owning phase, then QA reruns the affected checks. The owner-led UX walkthrough is the final pre-launch gate after fixes. |

Do not parallelize work by splitting one shared file across chats. A faster merge is not worth conflicting edits, duplicate transitions, or duplicated model context.
