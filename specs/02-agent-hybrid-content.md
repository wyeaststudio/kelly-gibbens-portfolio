# Agent Spec 02 — Typed Local Portfolio Content

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for
> the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Mission and hard scope

Use typed exports from `content/data/portfolio.ts` for structured site and
portfolio content, and `content/patterns/*.md` for teardown narratives. Load
the narratives at build time. Do not add a CMS, remote content service,
content API, webhook, runtime revalidation, editor interface, or ISR
invalidation.

This phase owns the content contract and loader boundary. It does not own UI,
route markup, CSS, or the interactive sandboxes.

## Content tree

```text
content/
  data/portfolio.ts
  patterns/
    combobox.md
    state-machine.md
    stepper.md
    token-inspector.md
    density-switcher.md
    scroll-data-overlay.md
lib/
  validatePortfolio.ts
```

`content/data/portfolio.ts` is the canonical source for structured values,
experience, skills, and pattern metadata. Pattern narratives
are authored separately as Markdown. Do not create KDG Online experience data.

## Structured TypeScript data contracts

Define exported types and typed portfolio objects in `content/data/portfolio.ts`. Use
`satisfies` or equivalent compile-time checks so invalid shapes and registry
keys fail TypeScript checks.

### `content/data/portfolio.ts` site settings

Export one typed `siteSettings` object with `title`, `description`,
`heroEyebrow`, `heroTitle`, `heroSummary`, optional public `contactEmail`,
`links` (`label`, absolute HTTPS `url`, and `placement`), and `availability`
(`status` and optional approved `message`). Use `not-stated` until the owner
confirms the wording/status. Include only verified public URLs
and contact details; keep `indexoblique.studio` and `wyeast.studio` as quiet
footer links. The availability status type is
`'available' | 'limited' | 'unavailable' | 'not-stated'`.

### `content/data/portfolio.ts` skill groups

Export the ordered `skillGroups` collection. Each group has a stable key, title,
order, and non-empty skills; each skill has a name and optional short
description. Do not add numeric ratings, percentages, or unsupported
proficiency claims. Leave unverified names/descriptions as `[TODO]` until
approved.

### `content/data/portfolio.ts` experience

Export typed experience entries for Wy'east Digital Studio, Nike, Lithia Motors
(Driveway.com), and CloudBolt Software. Export a compact
`Earlier Experience (2015–2019)` group with `isCompact: true` covering NWEA,
VML, and Redfuse Communications. Omit KDG Online.

Each entry includes a stable key, approved organization label, role, verified
`startDate`, `endDate` (`null` only for a confirmed current role), display/print
`order`, categories, summary, and verified impact/responsibility bullets. Use
`[TODO: ...]` for unknown dates, roles, organization details, and copy. Do not
infer dates or employment relationships. Required unresolved placeholders fail
the launch-readiness build. Dates use `YYYY-MM`; do not infer month precision
from year-only source material.

Use the canonical names in the approved resume drafts. Keep only genuinely
unverified copy as `[TODO]`; do not preserve stale label variants.

### `content/data/portfolio.ts` patterns

Export a typed pattern metadata collection with exactly one record per
component key. Each record conforms to the typed contract:

```ts
interface PatternMetadata {
  slug: 'combobox' | 'state-machine' | 'stepper'
    | 'token-inspector' | 'density-switcher' | 'scroll-data-overlay'
  category: 'interaction' | 'systems' | 'architecture'
  order: number
  title: string
  eyebrow: string
  shortSummary: string
  interactionPrompt: string
  tags: readonly string[]
  provenance: 'original'
  specAndTradeoffs: {
    constraints: readonly string[]
    decisions: readonly string[]
    tradeoffs: readonly string[]
  }
  accessibilityNotes: readonly string[]
  componentKey: PatternComponentKey
}
```

In addition, each record contains:

- `slug` is unique; `order` is a unique positive integer.
- `category` uses the existing interaction, systems/accessibility, or
  architecture grouping.
- `title` is approved; `eyebrow` may be empty when an overline adds no useful
  context.
- `shortSummary` is verified and concise; `interactionPrompt` is a specific
  instruction for the Bento interaction.
- `tags` are approved strings. All six demos are original implementations.
- `specAndTradeoffs` contains documented constraints, decisions, and
  trade-offs; `accessibilityNotes` describe verified behavior.
- `componentKey` is a code-owned registry key, never a path or imported module
  name.

The component registry key union is exactly:

```ts
type PatternComponentKey =
  | 'combobox'
  | 'state-machine'
  | 'stepper'
  | 'token-inspector'
  | 'density-switcher'
  | 'scroll-data-overlay'
```

Require the metadata slug and component key to correspond:

| `slug` | `componentKey` | Local content record |
| --- | --- | --- |
| `combobox` | `combobox` | `content/data/portfolio.ts` |
| `state-machine` | `state-machine` | `content/data/portfolio.ts` |
| `stepper` | `stepper` | `content/data/portfolio.ts` |
| `token-inspector` | `token-inspector` | `content/data/portfolio.ts` |
| `density-switcher` | `density-switcher` | `content/data/portfolio.ts` |
| `scroll-data-overlay` | `scroll-data-overlay` | `content/data/portfolio.ts` |

Use `[TODO: ...]` for unverified metadata. Do not invent specifications,
outcomes, or accessibility behavior.

## Loader and route integration

- `content/data/portfolio.ts` owns explicit typed site settings, skill groups,
  experience entries, and pattern metadata.
- Long-form teardowns live in `content/patterns/<slug>.md`, without frontmatter.
  Pair and validate the files with metadata at build time; do not require a
  remote content fetch.
- Render the narratives as Markdown data with the approved `react-markdown`
  `10.1.0` dependency; do not execute Markdown as code.
- `/patterns/[slug]` generates routes from validated metadata using
  `generateStaticParams`; pair metadata and teardown copy by slug. Await the
  Promise-valued `params` object. An unknown slug uses the App Router not-found
  path.
- The career timeline and `@media print` resume use the same validated
  local experience and skills data.

## Environment and deployment

- Do not add CMS credentials, webhook secrets, or content-runtime variables.
- The production build validates structured records and Markdown pairing. Draft
  placeholders are allowed while demos are in development, but must never be
  treated as launch-ready.
- Before launch, run `PORTFOLIO_LAUNCH_CHECK=1 npm run build` to reject
  unresolved placeholders.
  This flag is a local build check, not an API credential.
- Run `npm test` for the focused content-validation tests.
- A content edit takes effect after a successful deployment; there is no
  publish webhook or on-demand revalidation.
- Keep any site-origin configuration only if the metadata/deployment contract
  still needs it; it is unrelated to content loading.

## Acceptance criteria

- [ ] `siteSettings`, `skillGroups`, `experience`, and pattern metadata are
      typed exports under `content/data/portfolio.ts`.
- [ ] The experience set includes Wy'east, Nike, Lithia/Driveway, CloudBolt,
      and the compact Earlier Experience 2015–2019 group; KDG Online is absent.
- [ ] Pattern metadata has all required fields and a type-checked
      `componentKey` from the exact six-key registry and original provenance.
- [ ] Each pattern has one paired teardown in `content/patterns/*.md`.
- [ ] Missing/duplicate slugs, mismatched component keys, invalid provenance,
      and missing/orphaned Markdown bodies fail the production build.
- [ ] The launch-readiness build fails on required `[TODO]` values.
- [ ] The validated typed content layer exposes data for pattern routes, Bento
      cards, timeline, and print resume; consumer integration is verified in
      the owning UI and route-integration phases, not required to complete
      this content-contract phase.
- [ ] No runtime content fetch, service credentials, webhook, content API, or
      ISR invalidation remains.
- [ ] The implementation uses only approved dependencies and preserves
      Next.js App Router, WCAG 2.1 AA, and reduced-motion requirements.
