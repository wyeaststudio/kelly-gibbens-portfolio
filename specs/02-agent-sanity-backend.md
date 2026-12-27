# Agent Spec 02 — Sanity Backend / CMS

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md) for the boutique, zero-AI-slop, documentation-first, and scope mandates.

## Mission and hard scope

Implement and maintain the Sanity content contract for `kelly.gibbens.me`: schemas, GROQ queries, a server-only Sanity client, and `/app/api/revalidate/route.ts` for verified webhook-driven ISR.

**Do not edit UI components, route-page markup, Tailwind classes, `styles/globals.css`, `styles/print.css`, or Figma assets.** Do not add a Sanity Studio route or change the current route map unless the operator explicitly expands this task.

## Required preflight

1. Read `package.json` and `package-lock.json` for exact installed versions before writing code. Currently, `@sanity/types@7.1.0` and TypeScript `5.9.3` are present; `sanity`, `next-sanity`, `@sanity/client`, and `@sanity/webhook` are not.
2. Verify current official docs for Next.js App Router Route Handlers/ISR, Tailwind CSS, Sanity schemas/GROQ/webhook signatures, and the View Transitions API. At minimum, verify the APIs you touch in [`01-docs-and-standards.md`](./01-docs-and-standards.md) against installed versions.
3. Do not install any dependency not explicitly allowed here. **Approved candidates for this backend scope only:** `@sanity/client` (server-side query client) and `@sanity/webhook` (signature validation). Check official compatibility and exact versions first; ask before installing either if the operator has not authorized dependency changes. Ask before adding any other package.

## Files in scope

- `sanity/schemas/siteSettings.ts`
- `sanity/schemas/pattern.ts`
- `sanity/schemas/experience.ts`
- `sanity/schemas/skillGroup.ts`
- `sanity/schemas/index.ts`
- `sanity/lib/queries.ts`
- `sanity/lib/sanity.ts` (create if absent)
- `app/api/revalidate/route.ts`
- `.env.example` only for safe variable names/placeholders; never create or commit `.env.local`.
- `package.json` / lockfile only after dependency approval.

Preserve the existing `sanity/schemas/` path and current work. Do not silently rename it to `schemaTypes/`.

## Data contract

Sanity stores approved copy and metadata only. All interactive demo behavior and demo components stay in Next.js.

### `siteSettings` singleton

Fields: `title`, `description`, `heroEyebrow`, `heroTitle`, `heroSummary`, optional public `contactEmail`, approved `socialLinks`, and optional `ogImage`. Enforce one active document operationally or expose a documented singleton editor entry; schema type alone does not enforce singleton cardinality. Never put secrets in Sanity.

### `pattern` collection

Fields: `title`, unique `slug`, `summary`, category (`interaction`, `systems`, `architecture`), numeric `order`, `demoKey`, Portable Text body, optional structured `codeBlocks`, `specAndTradeoffs`, `keyboardShortcuts`, SEO title/description, and optional `publishedAt`.

- `demoKey` must be a validated enum/identifier mapped by code to a static component registry. Never treat it as a file path, module name, JSX, or executable content.
- Keep Portable Text block/annotation types explicit. Code block text is data and is escaped when rendered.

### `experience` collection

Fields: `organization`, `role`, required `startDate`, nullable `endDate`, summary, verified `impactBullets`, one or more categories, and explicit `order`. Do not invent titles, dates, achievements, metrics, or organization marks.

### `skillGroup` collection

Fields: `title`, `order`, `skills` with labels and optional descriptions, and optional grouping category. Do not add unsupported percentage/proficiency claims.

## GROQ and client

- Implement focused query constants in `sanity/lib/queries.ts` for site settings, experience, ordered skill groups, pattern slugs, and one pattern by `$slug`.
- Bind user/content values with GROQ parameters; never interpolate an untrusted slug into query text.
- Fetch only needed fields, shape result types, and validate `demoKey` against a static allowlist after fetching.
- `sanity/lib/sanity.ts` must be server-only. Validate required environment variables and use a stable API version/dataset from env; use the least-privileged access model. No read/write token may enter a Client Component or `NEXT_PUBLIC_*`.
- Attach cache tags at the actual cache boundary (`fetch` tags or documented cache directives). Coordinate exact tags with the webhook handler; revalidating an unassigned tag has no effect.
- Do not assume `next-sanity` or `@sanity/client` is installed. If adding a package is approved, verify current docs and lock the chosen version.

## Webhook and ISR contract

- Route path: `app/api/revalidate/route.ts`; App Router `POST` Route Handler only. Let Next handle unsupported methods or provide explicit method handling consistent with the installed version.
- Verify Sanity’s webhook signature with the current official helper or a correctly implemented raw-body HMAC flow before parsing or trusting the JSON. Fail closed when the secret is missing, the signature is absent/invalid, JSON is malformed, or payload shape/type is unsupported.
- The current official Sanity Next.js guide documents `parseBody` from `next-sanity/webhook`; the workspace does not install `next-sanity`. `@sanity/webhook` is the only signature-helper candidate explicitly listed for this task. Verify its current API before requesting/installing it.
- Validate the document type and slug; map them to a fixed tag allowlist such as `site-settings`, `experience`, `skill-groups`, `patterns`, and `pattern:<validated-slug>`. Never accept arbitrary tags, URLs, or paths from a request body.
- Use current Next.js `revalidateTag(tag, profile)` semantics. `"max"` is stale-while-revalidate; it does not synchronously refresh every route. Confirm the selected freshness profile with the operator’s expected content freshness and current official docs. Attach the same tags to cached data.
- Handle Sanity Content Lake propagation consistently with current official Sanity guidance; do not return success before signature validation and revalidation calls have succeeded.
- Keep logs free of secrets, raw payloads, and private content. Return explicit non-2xx status for configuration/auth/validation/revalidation failures; do not catch-and-return success.

Environment variables:

```dotenv
SANITY_PROJECT_ID=
SANITY_DATASET=production
SANITY_API_VERSION=2025-02-19
SANITY_API_READ_TOKEN=
SANITY_REVALIDATE_SECRET=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Only add `SANITY_API_READ_TOKEN` if the chosen dataset requires it; it remains server-only. `.env.example` contains blank placeholders only. Never make, expose, print, or commit real secret values.

## Acceptance criteria

- [ ] All four schemas and query projections match the content contract.
- [ ] Public query results are typed and untrusted fields are validated before use.
- [ ] No CMS content is executed and no secrets are sent to the browser.
- [ ] Invalid/missing signature, malformed JSON, unknown `_type`, and invalid slug do not trigger revalidation.
- [ ] Valid publish/update/delete events revalidate only the affected allowlisted tags and account for Content Lake propagation.
- [ ] `npm run lint`, `npm run typecheck`, and `npm run build` pass; production dependency tree and lockfile are coherent.
- [ ] Report any unimplemented Vercel/Sanity dashboard configuration; do not claim webhook end-to-end readiness without a real test event.
