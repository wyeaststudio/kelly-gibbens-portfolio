import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ViewTransition } from 'react';
import Markdown from 'react-markdown';
import DemoStage from '../../../components/patterns/DemoStage';
import PatternDemo from '../../../components/patterns/PatternDemo';
import { patternKeyboardShortcuts, patterns } from '../../../content/data/portfolio';
import { findPattern, readPatternNarrative } from '../../../lib/patterns';
import styles from './page.module.css';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return patterns.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pattern = findPattern(slug);
  if (!pattern) notFound();

  const url = `/patterns/${pattern.slug}`;
  return {
    title: pattern.title,
    description: pattern.shortSummary,
    alternates: { canonical: url },
    openGraph: {
      title: pattern.title,
      description: pattern.shortSummary,
      url,
      type: 'website',
    },
  };
}

export default async function PatternPage({ params }: Props) {
  const { slug } = await params;
  const pattern = findPattern(slug);
  if (!pattern) notFound();

  const narrative = await readPatternNarrative(pattern);
  const { constraints, decisions, tradeoffs } = pattern.specAndTradeoffs;

  return (
    <main id="main-content">
      <div className="mx-auto max-w-7xl px-page">
        <Link href={`/#pattern-${pattern.slug}`} className="inline-flex min-h-11 items-center font-medium underline">
          Back to patterns
        </Link>
        <ViewTransition name={`pattern-card-${pattern.slug}`} share="pattern-morph" default="none">
          <section aria-labelledby="demo-title" className="mt-4 flex min-h-screen min-h-[100svh] flex-col gap-6 rounded-xl border border-border bg-card p-6 text-card-foreground">
            <header className="max-w-3xl">
              <h1 className="font-display text-h1 font-semibold">{pattern.title}</h1>
              <p className="mt-4 text-body-large text-ink-muted">{pattern.shortSummary}</p>
            </header>
            <div>
              <h2 id="demo-title" className="text-h3 font-semibold">Live demo</h2>
              <p className="mt-2">{pattern.interactionPrompt}</p>
            </div>
            <DemoStage>
              <PatternDemo componentKey={pattern.componentKey} />
            </DemoStage>
          </section>
        </ViewTransition>
        <div className="grid gap-12 py-section lg:grid-cols-[minmax(0,13fr)_minmax(0,7fr)]">
          <div className="min-w-0">
            <article aria-label="Pattern details" className={styles.narrative}>
              <Markdown skipHtml>{narrative}</Markdown>
            </article>
            <section aria-labelledby="keyboard-title" className="mt-12">
              <h2 id="keyboard-title" className="text-h2 font-semibold">Keyboard controls</h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-foreground">
                      <th scope="col" className="py-3 pr-6">Keys</th>
                      <th scope="col" className="py-3">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patternKeyboardShortcuts[pattern.componentKey].map(({ keys, action }) => (
                      <tr key={keys} className="border-b border-border">
                        <th scope="row" className="py-3 pr-6 align-top font-medium">{keys}</th>
                        <td className="py-3">{action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
          <aside aria-labelledby="tradeoffs-title" className={`${styles.tradeoffs} min-w-0 rounded-xl border border-border bg-card p-6 text-card-foreground`}>
            <h2 id="tradeoffs-title" className="text-h3 font-semibold">Spec &amp; trade-offs</h2>
            {([
              ['Constraints', constraints],
              ['Decisions', decisions],
              ['Trade-offs', tradeoffs],
              ['Accessibility', pattern.accessibilityNotes],
            ] as const).map(([label, items]) => (
              <section key={label} className="mt-6">
                <h3 className="font-semibold">{label}</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5">
                  {items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            ))}
          </aside>
        </div>
      </div>
    </main>
  );
}
