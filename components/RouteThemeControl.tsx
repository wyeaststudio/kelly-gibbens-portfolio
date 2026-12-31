'use client';

import { usePathname } from 'next/navigation';
import ThemeControl from './ThemeControl';

export default function RouteThemeControl() {
  const pathname = usePathname();

  if (pathname === '/') return null;

  return (
    <header
      className="mx-auto flex min-h-16 max-w-7xl items-center justify-end px-page"
      data-print-hidden
    >
      <ThemeControl />
    </header>
  );
}
