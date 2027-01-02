'use client';

import { useState } from 'react';
import type { ExperienceEntry } from '../../content/data/portfolio';
import {
  experienceFilters,
  formatExperienceMonth,
  formatExperienceStatus,
  getExperienceGroups,
  type ExperienceFilter,
} from './experienceData';

function ExperienceRecord({
  entry,
  grouped,
}: {
  entry: ExperienceEntry;
  grouped: boolean;
}) {
  const OrganizationHeading = grouped ? 'h4' : 'h3';

  return (
    <article className="grid gap-3 md:grid-cols-[minmax(10rem,0.32fr)_1fr] md:gap-8">
      <p className="font-mono text-label text-ink-muted">
        <time dateTime={entry.startDate}>
          {formatExperienceMonth(entry.startDate)}
        </time>
        {'–'}
        {entry.endDate ? (
          <time dateTime={entry.endDate}>
            {formatExperienceMonth(entry.endDate)}
          </time>
        ) : (
          'Present'
        )}
      </p>
      <div>
        <header>
          <OrganizationHeading className="text-h4 font-semibold">
            {entry.organization}
          </OrganizationHeading>
          <p className="mt-1 font-medium">{entry.role}</p>
        </header>
        <p className="mt-3 text-ink-muted">{entry.summary}</p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          {entry.impact.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function ExperienceTimeline() {
  const [filter, setFilter] = useState<ExperienceFilter>('All');
  const groups = getExperienceGroups(filter);
  const visibleCount = groups.reduce(
    (count, group) => count + group.entries.length,
    0,
  );

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="mx-auto max-w-7xl px-page py-section"
    >
      <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <h2 id="experience-title" className="font-display text-h1 font-semibold">
          Experience
        </h2>
        <a
          href="/Kelly_Gibbens_Resume.pdf"
          download
          className="inline-flex min-h-11 items-center self-start rounded-md border border-border px-4 font-medium underline md:self-auto"
        >
          Download resume PDF
        </a>
      </header>

      <fieldset className="mt-8 min-w-0 border-0 p-0">
        <legend className="mb-3 font-medium">Filter experience by discipline</legend>
        <div className="flex flex-wrap gap-2">
          {experienceFilters.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className={`min-h-11 rounded-full border px-4 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                filter === option
                  ? 'border-accent bg-accent text-accent-foreground'
                  : 'border-border bg-card text-card-foreground'
              }`}
            >
              {option}
              {filter === option && (
                <span aria-hidden="true">✓</span>
              )}
            </button>
          ))}
        </div>
      </fieldset>

      <p className="sr-only" role="status" aria-live="polite">
        {formatExperienceStatus(filter, visibleCount)}
      </p>

      {visibleCount === 0 ? (
        <p className="mt-8">No roles match this discipline.</p>
      ) : (
        <ol
          id="experience-list"
          className="mt-10 divide-y divide-border border-y border-border"
        >
          {groups.map((group) =>
            group.title ? (
              <li key={group.key} className="py-6">
                <h3 className="font-display text-h3 font-semibold">
                  {group.title}
                </h3>
                <ol className="mt-3 divide-y divide-border">
                  {group.entries.map((entry) => (
                    <li
                      key={entry.key}
                      className={group.isCompact ? 'py-4' : 'py-6'}
                    >
                      <ExperienceRecord entry={entry} grouped />
                    </li>
                  ))}
                </ol>
              </li>
            ) : (
              group.entries.map((entry) => (
                <li key={entry.key} className="py-6">
                  <ExperienceRecord entry={entry} grouped={false} />
                </li>
              ))
            ),
          )}
        </ol>
      )}
    </section>
  );
}
