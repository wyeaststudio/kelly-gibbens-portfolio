'use client';

import { useEffect, useId, useReducer, useRef } from 'react';
import { initialTactileState, tactileReducer, type LatencyMode } from './tactileState';
import styles from './TactileStateMachine.module.css';

const modes: readonly { value: LatencyMode; label: string }[] = [
  { value: 'instant', label: 'Instant' },
  { value: 'delayed', label: '800 ms' },
  { value: 'error', label: 'Error' },
];

const messages = {
  idle: 'Ready to simulate. No data will be saved.',
  pending: 'Simulating save...',
  success: 'Simulation complete. No data was saved.',
  error: 'Simulated save failed. Choose the instant or 800 ms response, then retry.',
} as const;

export default function TactileStateMachine() {
  const id = useId();
  const [state, dispatch] = useReducer(tactileReducer, initialTactileState);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = state.status === 'pending';

  useEffect(() => () => {
    if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
  }, []);

  function runSimulation() {
    if (pending || timeoutRef.current !== null) return;

    dispatch({ type: 'start' });
    if (state.mode === 'delayed') {
      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null;
        dispatch({ type: 'finish' });
      }, 800);
    }
  }

  return (
    <div className="flex min-w-0 flex-col gap-4 text-body">
      <fieldset disabled={pending}>
        <legend className="font-medium">Simulated response</legend>
        <div className="flex flex-wrap gap-x-4">
          {modes.map((mode) => (
            <label key={mode.value} className="flex min-h-11 items-center gap-2">
              <input
                type="radio"
                name={`${id}-latency`}
                value={mode.value}
                checked={state.mode === mode.value}
                onChange={() => dispatch({ type: 'select-mode', mode: mode.value })}
              />
              {mode.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-busy={pending}>
        <button
          type="button"
          aria-disabled={pending}
          onClick={runSimulation}
          className="rounded-md text-left"
        >
          <span className={`${styles.pressSurface} inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-4 font-medium text-accent-foreground`}>
            {state.status === 'error' ? 'Retry simulation' : state.status === 'success' ? 'Run again' : 'Simulate save'}
          </span>
        </button>
      </div>

      <p role="status" aria-live="polite" className="min-h-10">
        {messages[state.status]}
      </p>
    </div>
  );
}
