import CmykPlates from '../components/hero/CmykPlates';
import TelemetryHud from '../components/hero/TelemetryHud';
import MasonryGrid from '../components/patterns/MasonryGrid';
import PatternDemo from '../components/patterns/PatternDemo';
import ShowcaseCard from '../components/patterns/ShowcaseCard';
import ExperienceTimeline from '../components/experience/ExperienceTimeline';
import PortfolioFooter from '../components/experience/PortfolioFooter';
import PrintResume from '../components/experience/PrintResume';
import SkillMatrix from '../components/experience/SkillMatrix';
import { patterns } from '../content/data/portfolio';

export default function HomePage() {
  return (
    <>
      <main id="main-content" className="min-h-screen">
        <section
          aria-labelledby="home-title"
          className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-page py-section xl:grid-cols-[minmax(0,1fr)_minmax(320px,560px)]"
        >
          <div className="flex min-w-0 flex-col gap-6">
            <TelemetryHud />
            <h1
              id="home-title"
              className="max-w-4xl font-display text-display font-semibold leading-[0.92] tracking-tight"
            >
              Kelly Gibbens
            </h1>
            <p className="max-w-2xl text-h3 text-ink-muted">
              Design Engineer &amp; Creative Technologist
            </p>
          </div>
          <CmykPlates />
        </section>
        <section id="patterns" aria-labelledby="patterns-title" className="mx-auto max-w-7xl px-page py-section">
          <h2 id="patterns-title" className="mb-8 font-display text-h1 font-semibold">Interactive patterns</h2>
          <MasonryGrid>
            {[...patterns].sort((a, b) => a.order - b.order).map((pattern) => (
              <ShowcaseCard key={pattern.slug} pattern={pattern}>
                <PatternDemo componentKey={pattern.componentKey} />
              </ShowcaseCard>
            ))}
          </MasonryGrid>
        </section>
        <ExperienceTimeline />
        <SkillMatrix />
        <PrintResume />
      </main>
      <PortfolioFooter />
    </>
  );
}
