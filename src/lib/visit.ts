'use client';
// Going back to a page should show it as it was left: the chosen weight, the open questions, a half-written message.
// Browsers do that for ordinary pages. Moving between pages inside the site rebuilds them, so it is done here,
// once per entry in the browser's history. Opening a page through a link starts it fresh.
import { useCallback, useLayoutEffect, useState } from 'react';

const memory = new Map<string, unknown>();
let made = 0;
function visitId(): string {
  const state = history.state as Record<string, unknown> | null;
  if (typeof state?.zafranVisit === 'string') return state.zafranVisit;
  const id = `${Date.now().toString(36)}-${++made}`;
  history.replaceState({ ...state, zafranVisit: id }, '');
  return id;
}

export const recall = <V,>(key: string) => memory.get(`${visitId()}:${key}`) as V | undefined;
export const remember = (key: string, value: unknown) => void memory.set(`${visitId()}:${key}`, value);

/** useState that also survives a refresh (only for choices, never for personal details). */
export function useVisitState<V extends string | number>(key: string, initial: V): [V, (v: V) => void] {
  const [value, setValue] = useState(initial);
  const name = () => `zafran:${visitId()}:${key}`;
  useLayoutEffect(() => {
    try {
      const saved = sessionStorage.getItem(name());
      // the HTML from the server cannot know this choice, so it is put back right after the page starts
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved !== null) setValue(JSON.parse(saved) as V);
    } catch { /* storage is off: start fresh */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const set = useCallback((v: V) => {
    setValue(v);
    try { sessionStorage.setItem(name(), JSON.stringify(v)); } catch { /* storage is off */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return [value, set];
}
