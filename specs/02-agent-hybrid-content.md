# Agent Spec 02 — Typed Content Data & Markdown Narratives

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for
> the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Mission and hard scope

Use typed TypeScript object modules for all structured site and portfolio data.
Use Markdown files only for the long-form bodies of pattern teardown routes.
Load both locally at build time; do not add a remote content service, content
API, webhook, runtime revalidation, or editor interface.

This phase owns the content contract and loader boundary. It does not own UI,
route markup, CSS, or the interactive sandboxes.

## Content tree

```text
content/
  data/
    siteSettings.ts
    skillGroups.ts
    experience.ts
    patterns.ts
  patterns/
    combobox.md
    state-machine.md
    stepper.md
    scroll-overlay.md
lib/
  content/
    types.ts
    queries.ts
    loader.ts
```

`content/data/` is the canonical source for structured values.
`content/patterns/` contains only long-form teardown narrative bodies; it does
not contain structured metadata. Do not create KDG Online experience data.

## Structured TypeScript data contracts

Define exported types in `lib/content/types.ts` and use them from the modules
under `content/data/`. Use `satisfies` or equivalent compile-time checks so
invalid shapes and registry keys fail TypeScript checks.

### `content/data/siteSettings.ts`

Export one typed `siteSettings` object with `title`, `description`,
`heroEyebrow`, `heroTitle`, `heroSummary`, optional public `contactEmail`,
`links` (`label`, absolute HTTPS `url`, and `placement`), and `availability`
(`status` and optional approved `message`). Availability must remain `[TODO]`
until the owner confirms the wording/status. Include only verified public URLs
and contact details; keep `indexoblique.studio` and `wyeast.studio` as quiet
footer links. The availability status type is
`'available' | 'limited' | 'unavailable' | 'not-stated'`.

### `content/data/skillGroups.ts`

Export the ordered `skillGroups` collection. Each group has a stable key, title,
order, and non-empty skills; each skill has a name and optional short
description. Do not add numeric ratings, percentages, or unsupported
proficiency claims. Leave unverified names/descriptions as `[TODO]` until
approved.

### `content/data/experience.ts`

Export typed experience entries for exactly these requested organizations:
Wy'east Digital Studio, Nike, Driveway.com/Lithia, Cloubolt, NWEA, VML, and Red
Fuse. Omit KDG Online.

Each entry includes a stable key, approved organization label, role, verified
`startDate`, `endDate` (`null` only for a confirmed current role), display/print
`order`, categories, summary, and verified impact/responsibility bullets. Use
`[TODO: ...]` for unknown dates, roles, organization details, and copy. Do not
infer dates or employment relationships. Required unresolved placeholders fail
the production build. Dates use `YYYY-MM`; do not infer month precision from
year-only source material.

Existing docs spell these names `CloudBolt Software` and `Redfuse`; the request
uses `Cloubolt` and `Red Fuse`. The requested `Driveway.com/Lithia` label also
needs confirmation as a single display name versus a company relationship.
Keep those labels marked `[TODO]` until confirmed.

### `content/data/patterns.ts`

Export a typed pattern metadata collection with exactly one record per
component key. Each record conforms to the typed contract:

```ts
interface PatternMetadata {
  slug: 'combobox' | 'state-machine' | 'stepper' | 'scroll-overlay'
  category: 'interaction' | 'systems' | 'architecture'
  order: number
  title: string
  eyebrow: string
  shortSummary: string
  interactionPrompt: string
  tags: readonly string[]
  provenance: 'original' | 'recreation'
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
- `tags` are approved strings. Do not imply original authorship for a
  recreation.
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
  | 'scroll-overlay'
```

Require the metadata slug and component key to correspond:

| `slug` | `componentKey` | Markdown body |
| --- | --- | --- |
| `combobox` | `combobox` | `content/patterns/combobox.md` |
| `state-machine` | `state-machine` | `content/patterns/state-machine.md` |
| `stepper` | `stepper` | `content/patterns/stepper.md` |
| `scroll-overlay` | `scroll-overlay` | `content/patterns/scroll-overlay.md` |

Use `[TODO: ...]` for unverified metadata. Do not invent pattern provenance,
specifications, outcomes, or accessibility behavior.

## Markdown narrative contract

- Each `content/patterns/<slug>.md` file contains only the long-form narrative
  for its matching typed metadata record. It has no YAML frontmatter and must
  not duplicate structured fields such as title, tags, prompt, provenance, or
  trade-off metadata.
- The body supplies the long-form teardown explanation and implementation
  narrative. Code examples are inert text; never evaluate or import Markdown
  content as code.
- The loader pairs a body to metadata using the exact slug/filename stem. A
  missing body, extra Markdown file, duplicate metadata slug, filename/slug
  mismatch, or metadata/component-key mismatch fails the build with an
  actionable error naming the record and path/key.
- Validate the pattern set against the four required slugs. Do not silently
  omit a record or render a successful-looking empty teardown.

## Loader and route integration

- `lib/content/types.ts` owns explicit types for site settings, skill groups,
  experience entries, pattern metadata, and the component key union.
- `lib/content/queries.ts` provides typed lookups for the site settings,
  ordered skills, ordered experience, all pattern metadata, and one pattern by
  validated slug.
- `lib/content/loader.ts` reads the four known Markdown bodies, pairs them with
  typed metadata, validates the exact slug/key/file sets, and exposes the
  resulting static content. No runtime network access or credentials are
  needed.
- `/patterns/[slug]` generates routes from validated metadata using
  `generateStaticParams`; metadata and narrative are loaded together by slug.
  An unknown slug uses the App Router not-found path.
- The career timeline and `@media print` resume use the same validated
  `experience` and `siteSettings` TypeScript data.
- Render Markdown safely. Any third-party Markdown parser/renderer requires
  explicit dependency approval before installation; do not add a package as
  part of this docs contract.

## Environment and deployment

- There are no content-service credentials, CMS environment variables,
  webhook secrets, or content-specific runtime environment variables.
- The deployment build includes the TypeScript data and Markdown narrative
  files, type-checks structured modules, and validates every metadata/body
  pairing before route generation. A content edit takes effect after a
  successful deployment; there is no publish webhook or on-demand
  revalidation.
- Keep any site-origin configuration only if the metadata/deployment contract
  still needs it; it is unrelated to content loading.

## Acceptance criteria

- [ ] `siteSettings`, `skillGroups`, `experience`, and pattern metadata are
      typed TypeScript modules under `content/data/`.
- [ ] The experience records are exactly the seven requested organizations;
      KDG Online is absent, and unverified values remain `[TODO]`.
- [ ] Pattern metadata has all required fields and a type-checked
      `componentKey` from the exact four-key registry.
- [ ] Four Markdown files contain narrative bodies only, with no frontmatter
      or duplicated structured metadata.
- [ ] Missing/duplicate slugs, missing/orphaned Markdown bodies, mismatched
      filename/slug keys, mismatched component keys, invalid provenance, and
      unresolved required `[TODO]` values fail the production build.
- [ ] The validated typed content layer exposes data for pattern routes, Bento
      cards, timeline, and print resume; consumer integration is verified in
      the owning UI and route-integration phases, not required to complete
      this content-contract phase.
- [ ] No runtime content fetch, service credentials, webhook, content API, or
      ISR invalidation remains.
- [ ] The implementation uses only approved dependencies and preserves
      Next.js App Router, WCAG 2.1 AA, and reduced-motion requirements.
