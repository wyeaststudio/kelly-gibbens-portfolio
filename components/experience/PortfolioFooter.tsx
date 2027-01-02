import { siteSettings } from '../../content/data/portfolio';

export default function PortfolioFooter() {
  const footerLinks = siteSettings.links.filter(
    (link) => link.placement === 'footer',
  );

  return (
    <footer
      data-print-hidden
      className="mx-auto grid max-w-7xl gap-8 border-t border-border px-page py-10 md:grid-cols-[1fr_auto]"
    >
      <div>
        <h2 className="text-label font-semibold uppercase tracking-wide">Contact</h2>
        {siteSettings.contactEmail && (
          <a
            href={`mailto:${siteSettings.contactEmail}`}
            className="mt-2 inline-flex min-h-11 items-center font-medium underline"
          >
            {siteSettings.contactEmail}
          </a>
        )}
      </div>
      <nav aria-label="Other sites">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-label text-ink-muted">
          {footerLinks.map((link) => (
            <li key={link.url}>
              <a href={link.url} className="inline-flex min-h-11 items-center underline">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </footer>
  );
}
