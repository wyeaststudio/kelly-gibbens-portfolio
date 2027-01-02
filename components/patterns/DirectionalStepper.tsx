'use client';

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { validateAllSteps, validateStep, type StepperError, type StepperField, type StepperValues } from './stepperData';
import styles from './DirectionalStepper.module.css';

const steps = ['Profile', 'Organization', 'Preferences', 'Review'] as const;
type SubmissionStatus = 'idle' | 'pending' | 'success' | 'error';

export default function DirectionalStepper() {
  const id = useId();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<StepperValues>({ displayName: '', organization: '', density: '' });
  const [error, setError] = useState<StepperError | null>(null);
  const [previous, setPrevious] = useState<{ step: number; direction: 'forward' | 'backward' } | null>(null);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [result, setResult] = useState<'success' | 'error'>('success');
  const [submission, setSubmission] = useState<SubmissionStatus>('idle');
  const [toastCleared, setToastCleared] = useState(false);
  const focusTarget = useRef<'heading' | StepperField | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const displayNameRef = useRef<HTMLInputElement>(null);
  const organizationRef = useRef<HTMLInputElement>(null);
  const densityRef = useRef<HTMLInputElement>(null);
  const submissionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pending = submission === 'pending';
  const outcome = submission === 'success' || submission === 'error' ? submission : null;

  useEffect(() => {
    const target = focusTarget.current;
    focusTarget.current = null;
    if (target === 'heading') headingRef.current?.focus();
    if (!target || target === 'heading') return;
    const input = { displayName: displayNameRef, organization: organizationRef, density: densityRef }[target].current;
    input?.focus();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // A radio group shakes as one box. Each failed attempt replays the shake.
    const field = target === 'density' ? input?.closest('[data-radio-group]') : input;
    field?.animate(
      { transform: ['0', '-6px', '5px', '-3px', '2px', '0'].map((x) => `translateX(${x})`) },
      { duration: 300, easing: 'ease-out' },
    );
  }, [step, error]);

  useEffect(() => {
    if (!previous) return;
    const timer = setTimeout(() => setPrevious(null), 220);
    return () => clearTimeout(timer);
  }, [previous]);

  useEffect(() => {
    if (!outcome) return;
    // Matches the toast's exit animation. A failed submission keeps its retry label.
    const timer = setTimeout(() => setToastCleared(true), 5000);
    return () => clearTimeout(timer);
  }, [outcome]);

  useEffect(() => () => {
    if (submissionTimer.current !== null) clearTimeout(submissionTimer.current);
  }, []);

  function showError(nextError: StepperError) {
    focusTarget.current = nextError.field;
    setError(nextError);
    if (nextError.step !== step) changeStep(nextError.step, false);
  }

  function changeStep(destination: number, focusHeading = true) {
    if (pending || destination === step || destination < 0 || destination >= steps.length) return;
    const nextDirection = destination > step ? 'forward' : 'backward';
    setPrevious({ step, direction: nextDirection });
    setDirection(nextDirection);
    if (focusHeading) focusTarget.current = 'heading';
    setStep(destination);
    if (destination !== 3) setSubmission('idle');
  }

  function moveForward() {
    const nextError = validateStep(step, values);
    if (nextError) {
      showError(nextError);
      return;
    }
    setError(null);
    changeStep(step + 1);
  }

  function handleNavigationKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (pending || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowRight' && index < steps.length - 1) {
      event.preventDefault();
      if (index === step) {
        moveForward();
      } else if (index + 1 === step) {
        headingRef.current?.focus();
      } else {
        setError(null);
        changeStep(index + 1);
      }
    } else if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      setError(null);
      changeStep(index - 1);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || submissionTimer.current !== null) return;
    if (step < 3) {
      moveForward();
      return;
    }
    const nextError = validateAllSteps(values);
    if (nextError) {
      showError(nextError);
      return;
    }
    setError(null);
    setToastCleared(false);
    setSubmission('pending');
    submissionTimer.current = setTimeout(() => {
      submissionTimer.current = null;
      setSubmission(result);
    }, 800);
  }

  function renderPanel(panelStep: number, snapshot = false) {
    const panelId = snapshot ? `${id}-outgoing` : id;
    const fieldError = (field: StepperField) => !snapshot && error?.field === field ? error.message : null;
    const inputClass = 'min-h-11 w-full rounded-md border border-foreground bg-background px-3 text-foreground aria-invalid:border-destructive';
    const errorClass = 'text-destructive-text';

    return (
      <>
        <h4 ref={snapshot ? undefined : headingRef} tabIndex={snapshot ? undefined : -1} className="text-h4 font-semibold">
          {steps[panelStep]}
        </h4>
        {panelStep === 0 && (
          <div className="flex flex-col gap-1">
            <label htmlFor={`${panelId}-displayName`} className="font-medium">Display name (required)</label>
            <input ref={snapshot ? undefined : displayNameRef} id={`${panelId}-displayName`} value={values.displayName}
              onChange={(event) => { setValues({ ...values, displayName: event.target.value }); setError(null); }}
              required aria-invalid={Boolean(fieldError('displayName'))}
              aria-describedby={fieldError('displayName') ? `${panelId}-displayName-error` : undefined}
              autoComplete="off" className={inputClass} />
            {fieldError('displayName') && <p id={`${panelId}-displayName-error`} className={errorClass}>{fieldError('displayName')}</p>}
          </div>
        )}
        {panelStep === 1 && (
          <div className="flex flex-col gap-1">
            <label htmlFor={`${panelId}-organization`} className="font-medium">Organization name (required)</label>
            <input ref={snapshot ? undefined : organizationRef} id={`${panelId}-organization`} value={values.organization}
              onChange={(event) => { setValues({ ...values, organization: event.target.value }); setError(null); }}
              required aria-invalid={Boolean(fieldError('organization'))}
              aria-describedby={fieldError('organization') ? `${panelId}-organization-error` : undefined}
              autoComplete="off" className={inputClass} />
            {fieldError('organization') && <p id={`${panelId}-organization-error`} className={errorClass}>{fieldError('organization')}</p>}
          </div>
        )}
        {panelStep === 2 && (
          <fieldset aria-describedby={fieldError('density') ? `${panelId}-density-error` : undefined}>
            <legend className="font-medium">Interface density (required)</legend>
            <div data-radio-group className={`flex flex-wrap gap-x-4 rounded-md border px-3 ${fieldError('density') ? 'border-destructive' : 'border-transparent'}`}>
              {(['Compact', 'Comfortable'] as const).map((density, index) => (
                <label key={density} className="flex min-h-11 items-center gap-2">
                  <input ref={!snapshot && index === 0 ? densityRef : undefined} type="radio"
                    name={`${panelId}-density`} value={density} checked={values.density === density}
                    onChange={() => { setValues({ ...values, density }); setError(null); }}
                    required
                    aria-describedby={fieldError('density') ? `${panelId}-density-error` : undefined} />
                  {density}
                </label>
              ))}
            </div>
            {fieldError('density') && <p id={`${panelId}-density-error`} className={errorClass}>{fieldError('density')}</p>}
          </fieldset>
        )}
        {panelStep === 3 && (
          <>
            <dl className="grid gap-2 wrap-anywhere">
              <div><dt className="font-medium">Display name</dt><dd>{values.displayName}</dd></div>
              <div><dt className="font-medium">Organization</dt><dd>{values.organization}</dd></div>
              <div><dt className="font-medium">Interface density</dt><dd>{values.density}</dd></div>
            </dl>
            <fieldset disabled={pending}>
              <legend className="font-medium">Simulated submission result</legend>
              <div className="flex flex-wrap gap-x-4">
                {(['success', 'error'] as const).map((option) => (
                  <label key={option} className="flex min-h-11 items-center gap-2 capitalize">
                    <input type="radio" name={`${panelId}-result`} checked={result === option}
                      onChange={() => setResult(option)} />{option === 'success' ? 'Success' : 'Error'}
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}
      </>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-4 text-body">
      <p>Use fictional details. Nothing is sent or saved.</p>
      <nav aria-label="Account setup steps">
        <ol className="grid grid-cols-4 gap-1">
          {steps.map((label, index) => {
            return (
              <li key={label} className="min-w-0">
                <button type="button" disabled={pending || index > step} aria-current={index === step ? 'step' : undefined}
                  onClick={() => { setError(null); changeStep(index); }}
                  onKeyDown={(event) => handleNavigationKey(event, index)}
                  className={`flex min-h-11 w-full flex-col items-center gap-1 rounded-sm text-center motion-safe:transition-opacity motion-safe:duration-250 disabled:cursor-not-allowed ${index > step ? 'opacity-50' : ''}`}>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-current" aria-hidden="true">
                    {index < step ? <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="m3 8 3 3 7-7" /></svg> : index + 1}
                  </span>
                  <span className="break-words text-label">{label}</span>
                  {index < step && <span className="text-label text-ink-muted">Completed</span>}
                </button>
              </li>
            );
          })}
        </ol>
        <div aria-hidden="true" className="mt-2 h-0.5 overflow-hidden bg-border">
          <div className={`${styles.rail} h-full origin-left bg-foreground`} style={{ transform: `scaleX(${step / 3})` }} />
        </div>
      </nav>

      <form noValidate onSubmit={submit} className="flex min-w-0 flex-col gap-4">
        <div className="relative min-w-0">
          {previous && (
            <div aria-hidden="true" inert className={`${styles.outgoing} ${previous.direction === 'forward' ? styles.exitForward : styles.exitBackward} pointer-events-none absolute inset-x-0 top-0 flex flex-col gap-4`}>
              {renderPanel(previous.step, true)}
            </div>
          )}
          <div key={step} className={`${previous ? (direction === 'forward' ? styles.enterForward : styles.enterBackward) : ''} flex min-w-0 flex-col gap-4`}>
            {renderPanel(step)}
          </div>
        </div>
        <div className="flex flex-wrap gap-3" aria-busy={pending}>
          {step > 0 && <button type="button" disabled={pending} onClick={() => { setError(null); changeStep(step - 1); }} className={`${styles.button} min-h-11 rounded-md border border-foreground px-4`}>Back</button>}
          {step < 3
            ? <button key="next" type="button" onClick={(event) => { event.preventDefault(); moveForward(); }} className={`${styles.button} min-h-11 rounded-md bg-accent px-4 text-accent-foreground`}>Next</button>
            : (
              <button key="submit" type="submit" aria-disabled={pending} className={`${styles.button} relative min-h-11 rounded-md bg-accent px-4 text-accent-foreground`}>
                <span className={pending ? 'opacity-0' : undefined}>{submission === 'error' ? 'Retry submission' : 'Submit'}</span>
                {pending && <span aria-hidden="true" className="absolute inset-0 m-auto size-4 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin" />}
              </button>
            )}
        </div>
        <p role="status" aria-live="polite" className="sr-only">
          {submission === 'pending' && 'Submitting'}
          {submission === 'success' && 'Success. Nothing was sent or saved.'}
          {submission === 'error' && 'Submission failed. Choose Success and retry, or go back to edit.'}
        </p>
      </form>
      {/* On the body so a transformed ancestor can't trap it. The status above announces it. */}
      {outcome && !toastCleared && createPortal(
        <div aria-hidden="true" className={`${styles.toast} fixed right-4 bottom-4 z-50 max-w-[calc(100vw-2rem)] rounded-md border bg-card px-4 py-3 text-body shadow-lg ${outcome === 'error' ? 'border-destructive text-destructive-text' : 'border-foreground text-card-foreground'}`}>
          <p className="font-semibold">{outcome === 'error' ? 'Submission failed' : 'Success'}</p>
          <p>{outcome === 'error' ? 'Choose Success and retry, or go back to edit.' : 'Nothing was sent or saved.'}</p>
        </div>,
        document.body,
      )}
    </div>
  );
}
