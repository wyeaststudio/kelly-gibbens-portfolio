import Link from 'next/link';
import { ViewTransition, type ReactNode } from 'react';
import type { PatternMetadata } from '../../content/data/portfolio';
import styles from './ShowcaseCard.module.css';

type ShowcaseCardProps = {
  pattern: Pick<PatternMetadata, 'slug' | 'title' | 'shortSummary' | 'interactionPrompt'>;
  children: ReactNode;
};

export default function ShowcaseCard({ pattern, children }: ShowcaseCardProps) {
  return (
    <ViewTransition name={`pattern-card-${pattern.slug}`} share="pattern-morph" default="none">
      <article id={`pattern-${pattern.slug}`} className="relative flex min-w-0 flex-col gap-4 break-words rounded-xl border border-border bg-card p-6 text-card-foreground">
        <div className="flex items-start gap-3">
          <header className="flex min-w-0 flex-1 flex-col gap-2">
            <h3 className="text-h4 font-semibold">{pattern.title}</h3>
            <p className="text-ink-muted">{pattern.shortSummary}</p>
          </header>
          <Link
            href={`/patterns/${pattern.slug}`}
            aria-label={`View ${pattern.title}`}
            title={`View ${pattern.title}`}
            className={styles.pageLink}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-5">
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </Link>
        </div>
        <details className={`min-w-0 ${styles.disclosure}`}>
          <summary className={styles.toggle}>
            <span>
              Try the demo<span className="sr-only">: {pattern.title}</span>
            </span>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={styles.chevron}>
              <path d="m6 9 6 6 6-6" />
            </svg>
          </summary>
          <div className={`flex min-w-0 flex-col gap-4 pt-4 ${styles.body}`}>
            <p>{pattern.interactionPrompt}</p>
            {children}
          </div>
        </details>
      </article>
    </ViewTransition>
  );
}
