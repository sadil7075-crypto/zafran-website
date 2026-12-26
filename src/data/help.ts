import type { Text } from '@/i18n';
import { ownerText } from './shop-details';
import type { Two } from './types';

export const steepSteps: [Text, Text][] = [
  ['Crush', 'Rub a pinch, about 20 threads, between your fingers or in a small mortar.'],
  ['Cover', 'Add two spoons of warm water or milk. Not boiling.'],
  ['Wait', 'Give it 20 minutes. The liquid turns gold.'],
  ['Pour', 'Add the threads and the liquid to the pot together.'],
];

/** Questions and answers. An answer is either a text of the site or one the shop owner writes in shop-details.ts. */
export const faqs: [Text, Text | Two][] = [
  ['How can I tell it is real?', 'Drop a few threads in warm water. Real saffron gives up its yellow slowly and the threads stay red. Dyed threads bleed at once and turn pale.'],
  ['How much do I need?', 'A pinch of about 20 threads is enough for a pot of rice for four. A gram of all-red saffron is roughly 500 threads.'],
  ['Which grade should I buy?', 'For the deepest colour, choose an all-red grade: Mongra, Negin or Sargol. Pushal is the everyday choice. Choose Lacha or Dasteh if you want to see the whole thread.'],
  ['How should I store it?', 'Keep it sealed, dry and out of the light. A cupboard is fine. The fridge is not, because it can be damp.'],
  ['How do I order?', 'Add what you want to your basket and send it to us as an order request. We reply to confirm the price, delivery and payment. Nothing is charged on this site.'],
  ['Where do you deliver?', ownerText.deliveryAnswer],
  ['Can I return it?', ownerText.returnsAnswer],
];
