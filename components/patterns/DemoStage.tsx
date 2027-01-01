'use client';

import { useState, type ReactNode } from 'react';

export default function DemoStage({ children }: { children: ReactNode }) {
  const [resetCount, setResetCount] = useState(0);

  return (
    <>
      <div className="flex justify-end">
        <button type="button" onClick={() => setResetCount((count) => count + 1)}
          className="min-h-11 rounded-md border border-foreground px-4 font-medium">
          Reset demo
        </button>
      </div>
      <div key={resetCount} className="min-w-0">
        <h3 className="sr-only">Interactive controls</h3>
        {children}
      </div>
    </>
  );
}
