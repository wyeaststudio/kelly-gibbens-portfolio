A fictional campaign card sits over a sample feed. Scroll down and it shrinks
into a circle with a + in it. Return to the top and it opens again. The X
dismisses it until the demo is reset or the page reloads.

## What changed

The card used to have its own small collapse button. Now you can select
anywhere on it. "View campaign" and the X sit above that target, so they still
do their own jobs.

The card presses in while you hold it, then clips down into the circle over a
quarter of a second. The X turns on hover. When you dismiss the card, the X
spins as everything fades.

## How it works

An IntersectionObserver watches a marker at the top of the scrollable feed.
The card is a sticky element inside that feed, so scrolling still works with
your pointer over it. It keeps its space when it collapses, and the rows don't
move. A manual choice lasts until the marker next leaves or returns to view.

If focus is on the campaign link or the X when the marker leaves view, automatic
collapse waits until focus leaves the card. Dismissing it moves focus to the
feed and tells screen readers the card is gone. With reduced motion on, every
change is immediate.

## The fallback

If IntersectionObserver isn't available, the card starts expanded and selecting
it still collapses it. The feed and campaign are examples; no campaign data is
sent.
