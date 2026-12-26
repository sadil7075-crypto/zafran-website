import { currency, prices, shop } from '@/data/shop-details';
import type { GradeId, Lang, Weight } from '@/data/types';
import { digits } from '@/i18n/digits';
import { say } from '@/i18n/live';

/** False while a detail is still a [placeholder]. */
export const isSet = (v: string) => v !== '' && !v.startsWith('[');

export function amount(lang: Lang, id: GradeId, weight: Weight, quantity = 1) {
  const price = prices[id][weight];
  return price == null ? say(lang, 'Price on request') : digits(lang, currency + Math.round(price * quantity * 100) / 100);
}

export const whatsapp = isSet(shop.whatsapp) ? shop.whatsapp : null;
export const email = isSet(shop.email) ? shop.email : null;
