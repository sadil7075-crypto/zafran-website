'use client';
import { useSyncExternalStore } from 'react';
import { isGrade, isWeight } from '@/data/grades';
import type { GradeId, Weight } from '@/data/types';

export type Item = { id: GradeId; w: Weight; q: number };

// Kept in this browser only, and shared by both languages.
const KEY = 'zafran-basket';
let items: Item[] | null = null;
const listeners = new Set<() => void>();

const valid = (i: unknown): i is Item => {
  const x = i as Partial<Item> | null;
  return !!x && isGrade(x.id) && isWeight(x.w) && typeof x.q === 'number' && x.q > 0;
};
function read(): Item[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(saved) ? saved.filter(valid) : [];
  } catch {
    return [];
  }
}
const current = () => (items ??= read());
function save(next: Item[]) {
  items = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: the basket lasts as long as the page */ }
  listeners.forEach((f) => f());
}
// another tab changed the basket, or the browser brought back a page it had put to sleep
function refresh() {
  items = read();
  listeners.forEach((f) => f());
}
const onPageShow = (e: PageTransitionEvent) => { if (e.persisted) refresh(); };
function subscribe(f: () => void) {
  if (!listeners.size) { addEventListener('storage', refresh); addEventListener('pageshow', onPageShow); }
  listeners.add(f);
  return () => {
    listeners.delete(f);
    if (!listeners.size) { removeEventListener('storage', refresh); removeEventListener('pageshow', onPageShow); }
  };
}

/** null in the HTML from the server, where the basket cannot be known yet. */
export const useBasket = () => useSyncExternalStore<Item[] | null>(subscribe, current, () => null);
export const countOf = (list: Item[] | null) => (list ?? []).reduce((n, i) => n + i.q, 0);

const same = (id: GradeId, w: Weight) => (i: Item) => i.id === id && i.w === w;
export function addToBasket(id: GradeId, w: Weight) {
  const list = current();
  save(list.some(same(id, w)) ? list.map((i) => (same(id, w)(i) ? { ...i, q: i.q + 1 } : i)) : [...list, { id, w, q: 1 }]);
}
export const changeQuantity = (id: GradeId, w: Weight, by: number) => save(current().map((i) => (same(id, w)(i) ? { ...i, q: i.q + by } : i)).filter((i) => i.q > 0));
export const removeFromBasket = (id: GradeId, w: Weight) => save(current().filter((i) => !same(id, w)(i)));
