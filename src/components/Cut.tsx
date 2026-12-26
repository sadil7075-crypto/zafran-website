import type { Product, Cut as Place } from '@/data/products';
import type { GradeId } from '@/data/types';
import type { Text } from '@/i18n';
import type { Page } from '@/lib/page';
import { CutDiagram } from './CutDiagram';

const places: { place: Place; at: number; top: number; note: Text; grades: GradeId[] }[] = [
  { place: 'tips', at: 40, top: 17, note: 'just the tips', grades: ['sargol'] },
  { place: 'red', at: 52, top: 24, note: 'all red', grades: ['mongra', 'negin'] },
  { place: 'tail', at: 67, top: 32, note: 'a little yellow', grades: ['pushal'] },
  { place: 'whole', at: 97, top: 40, note: 'the whole thread', grades: ['lacha', 'dasteh'] },
];

export const Cut = ({ page, product }: { page: Page; product?: Product }) => (
  <CutDiagram
    alt={page.t('The heart of a saffron flower: three deep red threads that turn orange where they join and run into one pale yellow stem')}
    here={product && places.findIndex((c) => c.place === product.cut)}
    rows={places.map((c) => ({ at: c.at, top: c.top, note: page.t(c.note), grades: c.grades.map((id) => ({ href: page.to(id), name: page.name(id), here: id === product?.id })) }))}
  />
);
