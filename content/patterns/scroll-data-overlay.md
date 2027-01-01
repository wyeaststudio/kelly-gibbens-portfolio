[TODO: Owner review of draft copy and title.]

A fictional campaign sits over a sample feed. Scroll down and the card
collapses; return to the top and it expands. The campaign control also works
without scrolling, and its link opens details inside the demo.

## How it works

An IntersectionObserver watches a marker at the top of the scrollable feed.
The card sits in a separate layer, so its state doesn't move the feed rows.
Manual choices last until the marker next crosses the viewport boundary.

If the campaign link has focus when the marker leaves view, automatic collapse
waits until focus leaves the overlay. Reduced motion removes the transition.

## The fallback

If IntersectionObserver isn't available, the card starts expanded and the
manual control remains available. The feed and campaign are examples; no
campaign data is sent.
