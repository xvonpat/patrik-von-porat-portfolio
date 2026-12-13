'use client';

import React, { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from 'react';

interface LiquidGlassContextValue {
  enabled: boolean;
  reducedMotion: boolean;
}

const LiquidGlassContext = createContext<LiquidGlassContextValue>({
  enabled: false,
  reducedMotion: false,
});

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function subscribeUrlOverride(callback: () => void) {
  window.addEventListener('popstate', callback);
  return () => window.removeEventListener('popstate', callback);
}

function getUrlOverrideSnapshot(): boolean | null {
  try {
    const param = new URLSearchParams(window.location.search).get('liquidGlass');
    if (param === '1' || param === 'true') return true;
    if (param === '0' || param === 'false') return false;
  } catch {
    // Ignore URL parsing errors
  }
  return null;
}

export function LiquidGlassProvider({
  enabled: serverEnabled = false,
  children,
}: {
  enabled?: boolean;
  children: ReactNode;
}) {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
  const override = useSyncExternalStore(
    subscribeUrlOverride,
    getUrlOverrideSnapshot,
    () => null
  );

  const active = (override ?? serverEnabled) && !reducedMotion;

  useEffect(() => {
    const root = document.documentElement;
    if (active) {
      root.setAttribute('data-liquid-glass', 'on');
    } else {
      root.removeAttribute('data-liquid-glass');
    }
    return () => {
      root.removeAttribute('data-liquid-glass');
    };
  }, [active]);

  return (
    <LiquidGlassContext.Provider value={{ enabled: active, reducedMotion }}>
      {children}
    </LiquidGlassContext.Provider>
  );
}

export function useLiquidGlass(): LiquidGlassContextValue {
  return useContext(LiquidGlassContext);
}
