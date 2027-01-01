'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { contrastLevel, contrastRatio } from './tokenContrast';
import styles from './TokenInspector.module.css';

type Theme = 'light' | 'dark';
type TokenName = '--background' | '--foreground' | '--border' | '--muted' | '--ring';
type CopyFeedback = { token: TokenName; outcome: 'copied' | 'failed' };

const tokens: readonly TokenName[] = ['--background', '--foreground', '--border', '--muted', '--ring'];

export default function TokenInspector({ initialTheme }: { initialTheme: Theme }) {
  const id = useId();
  const previewRef = useRef<HTMLDivElement>(null);
  const copyRequest = useRef(0);
  const [theme, setTheme] = useState(initialTheme);
  const [contrast, setContrast] = useState<{ theme: Theme; ratio: number | null } | null>(null);
  const [feedback, setFeedback] = useState<CopyFeedback | null>(null);

  useEffect(() => {
    function measure() {
      if (!previewRef.current) return;
      const style = getComputedStyle(previewRef.current);
      const foreground = style.getPropertyValue('--foreground').trim();
      const background = style.getPropertyValue('--background').trim();
      setContrast({
        theme,
        ratio: typeof CSS !== 'undefined' && CSS.supports('color', foreground) && CSS.supports('color', background)
          ? contrastRatio(foreground, background)
          : null,
      });
    }

    const frame = requestAnimationFrame(measure);
    const observer = new MutationObserver(measure);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [theme]);

  useEffect(() => () => { copyRequest.current += 1; }, []);

  async function copyToken(token: TokenName) {
    const request = ++copyRequest.current;
    setFeedback(null);
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(token);
      if (request === copyRequest.current) setFeedback({ token, outcome: 'copied' });
    } catch {
      if (request === copyRequest.current) setFeedback({ token, outcome: 'failed' });
    }
  }

  const currentContrast = contrast?.theme === theme ? contrast : null;

  return (
    <div className="flex min-w-0 flex-col gap-4 text-body">
      <fieldset>
        <legend className="font-medium">Preview theme</legend>
        <div className="flex flex-wrap gap-x-4">
          {(['light', 'dark'] as const).map((option) => (
            <label key={option} className="flex min-h-11 items-center gap-2 capitalize">
              <input type="radio" name={`${id}-preview-theme`} checked={theme === option}
                onChange={() => setTheme(option)} />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <div ref={previewRef} data-preview={theme}
        className={`${styles.preview} rounded-md border border-foreground bg-background p-4 text-foreground`}>
        <p role="status" aria-live="polite" className="font-medium">
          {!currentContrast
            ? 'Measuring contrast...'
            : currentContrast.ratio === null
              ? 'Contrast unavailable for these color values.'
              : `Foreground on background: ${currentContrast.ratio.toFixed(2)}:1 · ${contrastLevel(currentContrast.ratio)} (normal text)`}
        </p>
        <ul className="mt-3 flex flex-col gap-1">
          {tokens.map((token) => (
            <li key={token} className="flex min-w-0 items-center gap-3">
              <span aria-hidden="true" className="h-8 w-8 shrink-0 rounded-sm border border-foreground"
                style={{ backgroundColor: `var(${token})` }} />
              <button type="button" aria-label={`Copy ${token}`} onClick={() => copyToken(token)}
                className="min-h-11 min-w-0 break-all rounded-sm text-left font-mono underline">
                {token}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <p role="status" aria-live="polite">
        {feedback?.outcome === 'copied' && `Copied ${feedback.token}.`}
        {feedback?.outcome === 'failed' && <>Copy unavailable. Select and copy <code className="select-text">{feedback.token}</code> manually.</>}
      </p>
    </div>
  );
}
