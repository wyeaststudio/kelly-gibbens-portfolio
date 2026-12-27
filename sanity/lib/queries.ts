export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings"][0] {
    title,
    description,
    heroEyebrow,
    heroTitle,
    heroSummary,
    contactEmail,
    socialLinks[] { label, url },
    "ogImage": ogImage.asset->url
  }
`;

export const EXPERIENCE_QUERY = `
  *[_type == "experience"] | order(order asc, startDate desc) {
    organization,
    role,
    startDate,
    endDate,
    summary,
    impactBullets,
    categories
  }
`;

export const SKILL_GROUPS_QUERY = `
  *[_type == "skillGroup"] | order(order asc) {
    title,
    order,
    skills[] { label, description },
    category
  }
`;

export const PATTERN_SLUGS_QUERY = `
  *[_type == "pattern" && defined(slug.current)] {
    "slug": slug.current
  }
`;

export const PATTERN_BY_SLUG_QUERY = `
  *[_type == "pattern" && slug.current == $slug][0] {
    title,
    "slug": slug.current,
    summary,
    category,
    demoKey,
    portableText,
    codeBlocks[] { language, caption, code },
    specAndTradeoffs { constraints, decisions, tradeoffs, outcome },
    keyboardShortcuts[] { keys, description },
    seoTitle,
    seoDescription
  }
`;
