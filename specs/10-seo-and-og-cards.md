# SEO & Open Graph Cards — Social Sharing

> **Project Constitution:** Follow the repository [AGENTS.md](../AGENTS.md),
> especially its boutique-craft, zero-AI-slop, documentation-first, and scope
> rules.

## Intent

Search results and pasted links are part of the portfolio’s first impression.
Keep metadata accurate, specific, and visually consistent with the selected
Figma system. No generic gradient banners, stock imagery, or unsupported claims.

## Open Graph image system

### Routes and files

- Root share image: `app/opengraph-image.tsx`.
- Pattern-specific share image: `app/patterns/[slug]/opengraph-image.tsx`.
- Use the current Next.js Metadata Image conventions and `ImageResponse` only
  after verifying the API for the installed Next version.
- Use a consistent social-card canvas of **1200 × 630px** unless current
  platform guidance or the selected Figma frame calls for another documented
  size.
- Declare `alt`, dimensions, and content type using the current Next file-based
  metadata API. Confirm how route-level image files interact with
  `metadata.openGraph` to avoid duplicate/conflicting image tags.

### Art direction

- Match actual site typography, semantic colors, hairline borders, spacing, and
  print/editorial restraint. Ask for the Figma variables if they have not been
  selected; do not copy placeholder token values and call them final.
- Use a flat, intentional composition: typography, a fine rule/grid, one
  restrained CMYK registration motif, or a simple pattern marker. No generic
  gradients, neon, 3D blobs, stock photos, or fabricated employer logos.
- Root card: Kelly’s name and approved role positioning, with enough negative
  space to read at preview size.
- Pattern card: verified pattern title, category, and site identity. Clamp/fit
  long titles without clipping or dropping contrast; provide a deterministic
  neutral fallback for missing optional content.
- Keep essential text inside safe margins and test at small Slack/Messages
  preview sizes. Use locally available font assets or a documented safe
  system-font fallback; avoid remote font fetches inside image generation.

## Metadata conventions

- Root metadata lives in `app/layout.tsx` or `app/page.tsx` as appropriate.
  Pattern metadata is generated server-side from the published pattern record in
  `app/patterns/[slug]/page.tsx`.
- Set a canonical `metadataBase` of `https://kelly.gibbens.me`; use absolute
  canonical URLs on published pages. Pattern titles/descriptions must be unique,
  concise, and derived from approved content.
- Use `title`, `description`, canonical, Open Graph title/description/url/image,
  and Twitter/X card metadata through the current Next.js Metadata API. Do not
  hard-code stale duplicate values in multiple layers.
- Do not index unpublished drafts or preview-only content. Not-found patterns
  must not emit success-shaped title/description data.
- Avoid keyword stuffing. Use the real name, role, and accurate pattern subject
  naturally.

## JSON-LD `Person`

Render one site-wide `Person` JSON-LD object with only verified public data:

- `@context`: `https://schema.org`
- `@type`: `Person`
- `name`: Kelly Gibbens
- `url`: `https://kelly.gibbens.me`
- `jobTitle`: `Design Engineer & Creative Technologist`
- `sameAs`: only verified public profile URLs, if supplied and approved

Do not infer `worksFor`, credentials, education, address, award, or employer
relationships. Keep current and former organizations in the rendered experience
content only where approved; do not imply they are current employers. Serialize
structured data safely; do not inject raw Portable Text or untrusted CMS strings
into executable markup.

## Sitemap and robots

### `app/sitemap.ts`

- Return the canonical root URL and only published, indexable `/patterns/[slug]`
  URLs.
- Derive pattern paths from the same validated published-slug source as the
  route. Do not include drafts, empty slugs, `/api/revalidate`, or secondary
  external sites.
- Set `lastModified` only from trustworthy publication/update data. Do not
  synthesize future or fabricated dates.
- Ensure generated URLs are absolute and use the production canonical domain.

### `app/robots.ts`

- Allow public portfolio and published pattern routes.
- Disallow `/api/` and any implemented private/preview paths. Do not disallow
  CSS, JS, fonts, or public assets needed to render the page.
- Publish the canonical sitemap URL.

## Validation

- Inspect generated HTML metadata for `/` and at least one valid pattern route,
  including canonical URL, title, description, OG/Twitter image, and one Person
  JSON-LD object.
- Generate and inspect both image routes at their declared dimensions and at a
  reduced preview scale. Check contrast, long-title fallback, and theme
  consistency.
- Verify an unknown pattern returns a true not-found response and no misleading
  OG data.
- Confirm sitemap excludes drafts and robots does not block render-critical
  assets.
- Run existing lint, typecheck, and build commands. Do not install
  SEO/image/testing packages without explicit approval in the active spec.
