[TODO: Owner review of draft copy and title.]

Choose an instant response, an 800ms delay, or an error, then simulate a save.
Nothing is sent or saved.

## How it works

The delayed response shows a pending state and prevents another simulation from
starting. A status message describes the result without relying on the button's
press animation. After an error, choose a successful response and retry.

## What this leaves out

The response is controlled by the demo, not a network request. It doesn't
model a timeout, lost connection, or server-side validation.
