import Link from 'next/link';

export default function PatternNotFound() {
  return (
    <main id="main-content" className="mx-auto max-w-7xl px-page py-section">
      <h1 className="font-display text-h1 font-semibold">Pattern not found</h1>
      <p className="mt-4">This pattern isn&apos;t available.</p>
      <Link href="/#patterns" className="mt-6 inline-flex min-h-11 items-center font-medium underline">
        Back to patterns
      </Link>
    </main>
  );
}
