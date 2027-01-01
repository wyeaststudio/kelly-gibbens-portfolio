import Link from 'next/link';
import { ViewTransition, type ReactNode } from 'react';
import type { PatternMetadata } from '../../content/data/portfolio';

type BentoCardProps = {
  pattern: Pick<PatternMetadata, 'slug' | 'title' | 'shortSummary' | 'interactionPrompt'>;
  children: ReactNode;
};

export default function BentoCard({ pattern, children }: BentoCardProps) {
  return (
    <ViewTransition name={`pattern-card-${pattern.slug}`} share="pattern-morph" default="none">
      <article id={`pattern-${pattern.slug}`} className="flex min-w-0 flex-col gap-6 break-words rounded-xl border border-border bg-card p-6 text-card-foreground">
        <header className="flex flex-col gap-2">
          <h3 className="text-h4 font-semibold">{pattern.title}</h3>
          <p className="text-ink-muted">{pattern.shortSummary}</p>
        </header>
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <p>{pattern.interactionPrompt}</p>
          {children}
        </div>
        <Link
          href={`/patterns/${pattern.slug}`}
          className="inline-flex min-h-11 items-center self-start font-medium underline"
        >
          View {pattern.title}
        </Link>
      </article>
    </ViewTransition>
  );
}
