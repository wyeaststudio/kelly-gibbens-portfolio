'use client';

import { useId, useState } from 'react';
import styles from './DensitySwitcher.module.css';

type Density = 'compact' | 'default' | 'comfortable';

const densities: readonly { value: Density; label: string }[] = [
  { value: 'compact', label: 'Compact' },
  { value: 'default', label: 'Default' },
  { value: 'comfortable', label: 'Comfortable' },
];

export default function DensitySwitcher({ initialDensity }: { initialDensity: Density }) {
  const id = useId();
  const [density, setDensity] = useState(initialDensity);

  return (
    <div className="flex min-w-0 flex-col gap-4 text-body">
      <fieldset className="min-w-0">
        <legend className="mb-2 max-w-full font-medium [overflow-wrap:anywhere]">Record density</legend>
        <div className={styles.control}>
          {densities.map((option) => (
            <label key={option.value} className={styles.option}>
              <input
                type="radio"
                name={`${id}-density`}
                value={option.value}
                checked={density === option.value}
                onChange={() => setDensity(option.value)}
                className="sr-only"
              />
              <span className={styles.segment}>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <p className="mb-2 font-medium">Sample candidate</p>
        <div className={styles.recordArea}>
          {densities.map((option) => (
            <article
              key={option.value}
              aria-label="Sample candidate"
              aria-hidden={density !== option.value}
              data-density={option.value}
              className={`${styles.record} ${density !== option.value ? styles.hiddenRecord : ''}`}
            >
              <dl className={styles.summary}>
                <div className={styles.person}>
                  <dt className="sr-only">Name</dt>
                  <dd className="font-semibold">Avery Chen</dd>
                  <dt className="sr-only">Role</dt>
                  <dd>Product designer</dd>
                </div>
                <div>
                  <dt className="sr-only">Stage</dt>
                  <dd className={styles.stage}>Interview</dd>
                </div>
              </dl>
              <dl className={styles.metadata}>
                <div><dt>Location</dt><dd>Remote</dd></div>
                <div className={styles.additional}><dt>Next step</dt><dd>Portfolio review</dd></div>
              </dl>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
