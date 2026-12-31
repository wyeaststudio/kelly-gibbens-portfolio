import CmykPlates from '../components/hero/CmykPlates';
import TelemetryHud from '../components/hero/TelemetryHud';

export default function HomePage() {
  return (
    <main id="main-content" className="min-h-screen">
      <section
        aria-labelledby="home-title"
        className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-page py-section lg:grid-cols-[minmax(0,1fr)_minmax(320px,560px)]"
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
    </main>
  );
}
