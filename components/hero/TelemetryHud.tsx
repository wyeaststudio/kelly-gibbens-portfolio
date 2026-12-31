'use client';

import { useEffect, useRef } from 'react';
import ThemeControl from '../ThemeControl';
import styles from './TelemetryHud.module.css';

function getBreakpoint(width: number) {
  if (width >= 1280) return 'xl';
  if (width >= 1024) return 'lg';
  if (width >= 768) return 'md';
  if (width >= 640) return 'sm';
  return 'base';
}

export default function TelemetryHud() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const viewportValue = root.querySelector<HTMLElement>(
      '[data-hud-value="viewport"]',
    );
    const breakpointValue = root.querySelector<HTMLElement>(
      '[data-hud-value="breakpoint"]',
    );
    const gamutValue = root.querySelector<HTMLElement>(
      '[data-hud-value="gamut"]',
    );
    const dprValue = root.querySelector<HTMLElement>(
      '[data-hud-value="dpr"]',
    );
    const fpsValue = root.querySelector<HTMLElement>(
      '[data-hud-value="fps"]',
    );
    const positionValue = root.querySelector<HTMLElement>(
      '[data-hud-value="position"]',
    );

    if (
      !viewportValue ||
      !breakpointValue ||
      !gamutValue ||
      !dprValue ||
      !fpsValue ||
      !positionValue
    ) {
      return;
    }

    let resizeFrame = 0;
    let fpsFrame = 0;
    let fpsSampleStart = 0;
    let fpsFrameCount = 0;
    let visible = true;
    let documentVisible = true;
    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let dprMedia: MediaQueryList | undefined;

    const p3Media = window.matchMedia('(color-gamut: p3)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    const hero = root.closest('section');

    function updateP3() {
      gamutValue!.textContent = p3Media.matches ? 'P3-capable' : 'sRGB';
    }

    function updateViewport() {
      viewportValue!.textContent = `${window.innerWidth} × ${window.innerHeight}`;
      breakpointValue!.textContent = getBreakpoint(window.innerWidth);
      dprValue!.textContent = `${window.devicePixelRatio.toFixed(2)}×`;
    }

    function watchDpr() {
      dprMedia?.removeEventListener('change', watchDpr);
      dprValue!.textContent = `${window.devicePixelRatio.toFixed(2)}×`;
      dprMedia = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
      dprMedia.addEventListener('change', watchDpr);
    }

    function queueViewportUpdate() {
      if (resizeFrame) return;
      resizeFrame = window.requestAnimationFrame(() => {
        resizeFrame = 0;
        updateViewport();
      });
    }

    function stopFps() {
      if (fpsFrame) {
        window.cancelAnimationFrame(fpsFrame);
        fpsFrame = 0;
      }
      fpsSampleStart = 0;
      fpsFrameCount = 0;
    }

    function measureFps(timestamp: number) {
      if (!visible || !documentVisible) {
        stopFps();
        return;
      }

      if (!fpsSampleStart) fpsSampleStart = timestamp;
      fpsFrameCount += 1;

      const elapsed = timestamp - fpsSampleStart;
      if (elapsed >= 1000) {
        const fps = Math.round((fpsFrameCount * 1000) / elapsed);
        fpsValue!.textContent = `${fps} FPS`;
        fpsSampleStart = timestamp;
        fpsFrameCount = 0;
      }

      fpsFrame = window.requestAnimationFrame(measureFps);
    }

    function startFps() {
      if (fpsFrame || !visible || !documentVisible) return;
      fpsFrame = window.requestAnimationFrame(measureFps);
    }

    function updateDocumentVisibility() {
      documentVisible = document.visibilityState === 'visible';
      if (documentVisible) startFps();
      else stopFps();
    }

    function resetPosition() {
      if (pointerFrame) {
        window.cancelAnimationFrame(pointerFrame);
        pointerFrame = 0;
      }
      positionValue!.textContent = '— × —';
    }

    function updatePointerPosition() {
      pointerFrame = 0;
      if (!hero || coarsePointer.matches) {
        resetPosition();
        return;
      }

      const bounds = hero.getBoundingClientRect();
      const x = Math.round(pointerX - bounds.left);
      const y = Math.round(pointerY - bounds.top);
      positionValue!.textContent = `${x} × ${y}`;
    }

    function queuePointerPosition(event: PointerEvent) {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') {
        resetPosition();
        return;
      }

      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!pointerFrame) {
        pointerFrame = window.requestAnimationFrame(updatePointerPosition);
      }
    }

    updateViewport();
    updateP3();
    watchDpr();

    window.addEventListener('resize', queueViewportUpdate);
    p3Media.addEventListener('change', updateP3);
    document.addEventListener('visibilitychange', updateDocumentVisibility);
    hero?.addEventListener('pointermove', queuePointerPosition);
    hero?.addEventListener('pointerleave', resetPosition);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? false;
        if (visible) startFps();
        else stopFps();
      },
      { threshold: 0.1 },
    );
    visibilityObserver.observe(root);

    updateDocumentVisibility();

    return () => {
      window.removeEventListener('resize', queueViewportUpdate);
      p3Media.removeEventListener('change', updateP3);
      dprMedia?.removeEventListener('change', watchDpr);
      document.removeEventListener(
        'visibilitychange',
        updateDocumentVisibility,
      );
      hero?.removeEventListener('pointermove', queuePointerPosition);
      hero?.removeEventListener('pointerleave', resetPosition);
      visibilityObserver.disconnect();
      if (resizeFrame) window.cancelAnimationFrame(resizeFrame);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
      stopFps();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={styles.hud}
      role="group"
      aria-label="Live display telemetry"
    >
      <div className={styles.toolbar}>
        <span className={styles.instrumentLabel}>Telemetry</span>
        <ThemeControl />
      </div>
      <dl className={styles.metrics}>
        <div className={styles.metric}>
          <dt>Viewport</dt>
          <dd data-hud-value="viewport">—</dd>
        </div>
        <div className={styles.metric}>
          <dt>Breakpoint</dt>
          <dd data-hud-value="breakpoint">—</dd>
        </div>
        <div className={styles.metric}>
          <dt>Color Gamut</dt>
          <dd data-hud-value="gamut">—</dd>
        </div>
        <div className={styles.metric}>
          <dt>DPR</dt>
          <dd data-hud-value="dpr">—</dd>
        </div>
        <div className={styles.metric}>
          <dt>FPS</dt>
          <dd data-hud-value="fps">Measuring</dd>
        </div>
        <div className={styles.metric}>
          <dt>Position</dt>
          <dd data-hud-value="position">— × —</dd>
        </div>
      </dl>
    </div>
  );
}
