A fictional campaign card sits over a sample feed. Scroll down to collapse it
into a circle; return to the top to expand it. Selecting the card does the same
without scrolling. Its link opens details inside the demo, and the X dismisses
it until the demo is reset or the page reloads.

## How it works

An IntersectionObserver watches a marker at the top of the scrollable feed.
The card sticks to the bottom of the feed and keeps its space when it changes,
so the rows don't move. Manual choices last until the marker next crosses the
viewport boundary.

If focus is on the campaign link or the X when the marker leaves view, automatic
collapse waits until focus leaves the card. Reduced motion removes the
transitions.

## The fallback

If IntersectionObserver isn't available, the card starts expanded and selecting
it still collapses it. The feed and campaign are examples; no campaign data is
sent.
