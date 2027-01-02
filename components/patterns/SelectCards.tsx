'use client';

import { useId, useState, type KeyboardEvent } from 'react';
import {
  addOns,
  pickAddOn,
  selectionForMode,
  type AddOnId,
  type SelectionMode,
} from './selectCardsData';
import styles from './SelectCards.module.css';

type CardSize = 'full' | 'condensed';

export default function SelectCards() {
  const id = useId();
  const [mode, setMode] = useState<SelectionMode>('single');
  const [size, setSize] = useState<CardSize>('full');
  const [selected, setSelected] = useState<readonly AddOnId[]>([]);
  const selectedTitles = addOns.filter((addOn) => selected.includes(addOn.id)).map((addOn) => addOn.title);

  function changeMode(nextMode: SelectionMode) {
    setMode(nextMode);
    setSelected((current) => selectionForMode(current, nextMode));
  }

  // Native radios and checkboxes ignore Enter, so route it to a click.
  function pickOnEnter(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== 'Enter') return;
    event.preventDefault();
    if (!event.repeat) event.currentTarget.click();
  }

  return (
    <div className="flex min-w-0 flex-col gap-4 text-body">
      <div className="flex flex-wrap gap-x-8 gap-y-2">
        <fieldset>
          <legend className="font-medium">Selection</legend>
          <div className="flex flex-wrap gap-x-4">
            {(['single', 'multiple'] as const).map((value) => (
              <label key={value} className="flex min-h-11 items-center gap-2 capitalize">
                <input
                  type="radio"
                  name={`${id}-mode`}
                  value={value}
                  checked={mode === value}
                  onChange={() => changeMode(value)}
                />
                {value}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-medium">Card size</legend>
          <div className="flex flex-wrap gap-x-4">
            {(['full', 'condensed'] as const).map((value) => (
              <label key={value} className="flex min-h-11 items-center gap-2 capitalize">
                <input
                  type="radio"
                  name={`${id}-size`}
                  value={value}
                  checked={size === value}
                  onChange={() => setSize(value)}
                />
                {value}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <fieldset className="min-w-0">
        <legend className="mb-2 font-medium">
          {mode === 'single' ? 'Choose one add-on' : 'Choose any add-ons'}
        </legend>
        <div data-size={size} className={styles.cards}>
          {addOns.map((addOn, index) => (
            <label key={addOn.id} className={styles.card}>
              <svg aria-hidden="true" className={styles.outline}>
                <rect x="1" y="1" rx="11" pathLength="1" />
              </svg>
              <span className={styles.icon}>
                <span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d={addOn.icon} />
                  </svg>
                </span>
              </span>
              <span id={`${id}-${addOn.id}-title`} className={styles.title}>{addOn.title}</span>
              <input
                type={mode === 'single' ? 'radio' : 'checkbox'}
                // No shared name: a named radio group is a single Tab stop.
                // The explicit tabIndex keeps the card in Safari's Tab order.
                tabIndex={0}
                value={addOn.id}
                checked={selected.includes(addOn.id)}
                onChange={() => setSelected((current) => pickAddOn(current, addOn.id, mode))}
                onKeyDown={pickOnEnter}
                aria-posinset={mode === 'single' ? index + 1 : undefined}
                aria-setsize={mode === 'single' ? addOns.length : undefined}
                aria-labelledby={`${id}-${addOn.id}-title`}
                aria-describedby={size === 'full' ? `${id}-${addOn.id}-description` : undefined}
                className={styles.control}
              />
              <span className={styles.details}>
                <span id={`${id}-${addOn.id}-description`} className="text-ink-muted">
                  {addOn.description}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <p role="status" aria-live="polite" className="min-h-10">
        {selectedTitles.length === 0
          ? 'No add-ons selected.'
          : `Selected: ${selectedTitles.join(', ')}.`}
      </p>
    </div>
  );
}
