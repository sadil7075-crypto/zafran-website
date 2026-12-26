import type { GradeId, Two, Weight } from './types';

export const grades: { id: GradeId; name: Two }[] = [
  { id: 'mongra', name: { en: 'Mongra', fa: 'مونگرا' } },
  { id: 'negin', name: { en: 'Negin', fa: 'نگین' } },
  { id: 'sargol', name: { en: 'Sargol', fa: 'سرگل' } },
  { id: 'pushal', name: { en: 'Pushal', fa: 'پوشال' } },
  { id: 'lacha', name: { en: 'Lacha', fa: 'لاچا' } },
  { id: 'dasteh', name: { en: 'Dasteh', fa: 'دسته' } },
];
export const gradeName = Object.fromEntries(grades.map((g) => [g.id, g.name])) as Record<GradeId, Two>;
export const isGrade = (id: unknown): id is GradeId => grades.some((g) => g.id === id);

export const weights: Weight[] = [1, 2, 5];
export const isWeight = (w: unknown): w is Weight => weights.some((x) => x === w);
