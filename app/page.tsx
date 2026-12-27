export default function HomePage() {
  return (
    <main id="main-content" className="min-h-screen">
      <section
        aria-labelledby="home-title"
        className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center gap-5 px-page py-section"
      >
        <p className="font-mono text-sm text-ink-muted">Portfolio foundation</p>
        <h1
          id="home-title"
          className="max-w-4xl font-display text-display font-semibold tracking-tight"
        >
          Kelly Gibbens
        </h1>
        <p className="max-w-2xl text-xl text-ink-muted">
          Senior Design Engineer &amp; Creative Technologist
        </p>
      </section>
    </main>
  );
}
