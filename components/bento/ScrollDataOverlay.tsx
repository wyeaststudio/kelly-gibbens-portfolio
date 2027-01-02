'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore, type FocusEvent } from 'react';
import styles from './ScrollDataOverlay.module.css';

const entries = [
  ['Brief', 'A sample campaign for a trail journal.'],
  ['Audience', 'People planning local walks.'],
  ['Creative', 'An illustration and short copy.'],
  ['Placement', 'A card in a campaign feed.'],
  ['Schedule', 'Draft, review, and launch.'],
  ['Review', 'Check the content and destination.'],
];

const subscribeToSupport = () => () => {};
const observerSupported = () => typeof window.IntersectionObserver === 'function';
const serverSupport = () => true;

export default function ScrollDataOverlay() {
  const id = useId();
  const detailsId = `${id}-campaign-details`;
  const panelId = `${id}-campaign`;
  const viewportRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const deferred = useRef<boolean | null>(null);
  const manuallyChanged = useRef(false);
  const [expanded, setExpanded] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const supported = useSyncExternalStore(subscribeToSupport, observerSupported, serverSupport);

  useEffect(() => {
    const viewport = viewportRef.current;
    const sentinel = sentinelRef.current;
    if (!supported || typeof window.IntersectionObserver !== 'function' || !viewport || !sentinel) return;

    let previous: boolean | null = null;
    const observer = new IntersectionObserver((changes) => {
      for (const change of changes) {
        // A closed showcase card hides the feed, which is not the same as scrolling away.
        if (change.target !== sentinel || viewport.checkVisibility?.() === false) continue;
        const visible = change.isIntersecting;
        if (previous === null) {
          previous = visible;
          if (manuallyChanged.current) continue;
        } else if (previous === visible) {
          continue;
        } else {
          previous = visible;
        }

        if (!visible && panelRef.current?.contains(document.activeElement)) {
          deferred.current = false;
        } else {
          deferred.current = null;
          setExpanded(visible);
        }
      }
    }, { root: viewport, threshold: 0 });

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [supported]);

  function toggle() {
    manuallyChanged.current = true;
    deferred.current = null;
    if (expanded && panelRef.current?.contains(document.activeElement)) {
      toggleRef.current?.focus();
    }
    setExpanded((current) => !current);
  }

  function dismiss() {
    // The dismissed card becomes inert, so focus has to leave it first.
    viewportRef.current?.focus({ preventScroll: true });
    setDismissed(true);
  }

  function handleOverlayBlur(event: FocusEvent<HTMLDivElement>) {
    if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
    if (deferred.current !== null) {
      setExpanded(deferred.current);
      deferred.current = null;
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-3 text-body">
      <p>Scroll the sample feed or select the card to collapse it.</p>
      {!supported && <p role="status">Automatic collapse is unavailable. Select the card instead.</p>}
      <p role="status" className="sr-only">
        {dismissed ? 'Campaign card dismissed until the demo is reset or the page reloads.' : ''}
      </p>
      <div className={styles.frame}>
        <div ref={viewportRef} role="region" aria-label="Sample campaign feed" tabIndex={0} className={styles.viewport}>
          <div ref={sentinelRef} className={styles.sentinel} aria-hidden="true" />
          <ul className={styles.entries}>
            {entries.map(([title, description]) => (
              <li key={title}>
                <span className="font-medium">{title}</span>
                <span>{description}</span>
              </li>
            ))}
          </ul>
          <section id={detailsId} tabIndex={-1} className={styles.details}>
            <h4 className="font-semibold">Campaign details</h4>
            <p>This sample stays in the demo; no campaign data is sent.</p>
          </section>
          <div className={styles.overlay} data-expanded={expanded} data-dismissed={dismissed}
            inert={dismissed} onBlur={handleOverlayBlur}>
            <button ref={toggleRef} type="button" aria-expanded={expanded} aria-controls={panelId}
              aria-label={expanded ? 'Collapse campaign' : 'Expand campaign'}
              onClick={toggle} className={styles.toggle}>
              <span aria-hidden="true" className={styles.plus}>+</span>
            </button>
            <div ref={panelRef} id={panelId} aria-hidden={!expanded} inert={!expanded}
              className={styles.panel}>
              <svg className={styles.artwork} viewBox="0 0 96 96" aria-hidden="true" focusable="false">
                <rect width="96" height="96" fill="var(--secondary)" />
                <circle cx="67" cy="27" r="11" fill="var(--background)" />
                <path d="M0 72 26 42 46 63 60 49 96 85V96H0Z" fill="var(--accent)" />
                <path d="M0 87 27 62 44 79 55 69 84 96H0Z" fill="var(--primary)" />
              </svg>
              <div className={styles.campaignCopy}>
                <p className="font-semibold">Field Notes</p>
                <p>A sample trail journal campaign.</p>
                <a href={`#${detailsId}`} className={styles.campaignLink}>View campaign</a>
              </div>
              <button type="button" aria-label="Dismiss campaign" onClick={dismiss} className={styles.dismiss}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" className="size-4">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
