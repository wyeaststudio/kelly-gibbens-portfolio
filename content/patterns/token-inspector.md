[TODO: Owner review of draft copy and title.]

Switch between light and dark previews to inspect five theme variables. The
preview is separate from the site's theme control, so changing one doesn't
change the other.

## How it works

The demo reads the preview's foreground and background values and calculates a
contrast ratio for normal text. It labels the result AAA, AA, or Fail, using the
unrounded ratio for the threshold. Each token name is a copy button. If copying
is unavailable, the name remains available to select and copy manually.

## What this leaves out

The ratio describes foreground against background only. It isn't a contrast
audit of every component or color pairing. If the color values can't be
resolved by the calculation, the demo reports that contrast is unavailable.
