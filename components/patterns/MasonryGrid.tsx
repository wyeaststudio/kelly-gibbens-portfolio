import { Children, type ReactNode } from 'react';

export default function MasonryGrid({ children }: { children: ReactNode }) {
  // Independent columns so an opening card only pushes the cards below it.
  // Splitting in order keeps focus order matched to the layout at every width.
  const cards = Children.toArray(children);
  const half = Math.ceil(cards.length / 2);

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-start">
      {[cards.slice(0, half), cards.slice(half)].map((column, index) => (
        <div key={index} className="flex min-w-0 flex-col gap-6 md:flex-1">
          {column}
        </div>
      ))}
    </div>
  );
}
