import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

export const runtime = "nodejs";

type RevalidatableType = "siteSettings" | "experience" | "skillGroup" | "pattern";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function matchesSecret(candidate: string, expected: string): boolean {
  const candidateDigest = createHash("sha256").update(candidate).digest();
  const expectedDigest = createHash("sha256").update(expected).digest();

  return timingSafeEqual(candidateDigest, expectedDigest);
}

function patternSlug(value: unknown): string | null {
  const slug =
    typeof value === "string"
      ? value
      : isRecord(value) && typeof value.current === "string"
        ? value.current
        : null;

  if (slug === null) {
    return null;
  }

  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : null;
}

export async function POST(request: Request): Promise<Response> {
  const expectedSecret = process.env.SANITY_REVALIDATE_SECRET;

  if (!expectedSecret) {
    return Response.json(
      { error: "Revalidation is not configured." },
      { status: 500 },
    );
  }

  const authorization = request.headers.get("authorization");
  const candidate = authorization?.startsWith("Bearer ")
    ? authorization.slice("Bearer ".length)
    : "";

  if (!candidate || !matchesSecret(candidate, expectedSecret)) {
    return Response.json({ error: "Unauthorized." }, { status: 401 });
  }

  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Malformed JSON payload." }, { status: 400 });
  }

  if (!isRecord(payload) || typeof payload._type !== "string") {
    return Response.json({ error: "Invalid webhook payload." }, { status: 400 });
  }

  let documentType: RevalidatableType;
  let tags: string[];

  switch (payload._type) {
    case "siteSettings":
      documentType = "siteSettings";
      tags = ["site-settings"];
      break;
    case "experience":
      documentType = "experience";
      tags = ["experience"];
      break;
    case "skillGroup":
      documentType = "skillGroup";
      tags = ["skill-groups"];
      break;
    case "pattern": {
      const slug =
        payload.slug === undefined ? null : patternSlug(payload.slug);

      if (payload.slug !== undefined && slug === null) {
        return Response.json({ error: "Invalid pattern slug." }, { status: 400 });
      }

      documentType = "pattern";
      tags = ["patterns"];

      if (slug) {
        tags.push(`pattern:${slug}`);
      }

      break;
    }
    default:
      return Response.json(
        { error: "Unsupported document type." },
        { status: 400 },
      );
  }

  try {
    for (const tag of tags) {
      revalidateTag(tag, "max");
    }
  } catch (error) {
    console.error("Sanity content revalidation failed.", {
      documentType,
      error,
    });

    return Response.json({ error: "Revalidation failed." }, { status: 500 });
  }

  return Response.json({ revalidated: true, documentType });
}
