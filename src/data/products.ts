import type { Text } from '@/i18n';
import type { GradeId } from './types';

/** Where on the thread this grade is cut (see CutDiagram). */
export type Cut = 'tips' | 'red' | 'tail' | 'whole';
export type Product = { id: GradeId; origin: Text; cut: Cut; group: 'red' | 'yellow'; short: Text; long: Text; looks: Text; best: Text; kept: Text };

// Prices are in shop-details.ts, names in grades.ts, Persian in i18n/fa-pages.ts.
export const products: Product[] = [
  { id: 'mongra', origin: 'Kashmiri saffron', cut: 'red', group: 'red',
    short: 'Dark, thick and all red, trimmed clear of the yellow.',
    long: 'The all-red cut of Kashmiri saffron. The threads are dark and thick, and everything yellow has been trimmed away.',
    looks: 'Dark crimson, thick, slightly curled', best: 'Kehwa, biryani and slow-cooked milk', kept: 'Only the red' },
  { id: 'negin', origin: 'Persian saffron cut', cut: 'red', group: 'red',
    short: 'Long, straight and all red, for when the threads will be seen.',
    long: 'Long, straight threads, all red and hardly broken. It is the tidiest cut, so use it where people will see the threads.',
    looks: 'Bright red, long and even', best: 'Finishing rice, desserts and gifts', kept: 'Only the red' },
  { id: 'sargol', origin: 'Persian saffron cut', cut: 'tips', group: 'red',
    short: 'Just the tips. Shorter, more broken and easy to crush.',
    long: 'Sargol means top of the flower, and that is all it is: the red tips. They are short and break easily, which makes them simple to grind.',
    looks: 'Short red tips with some crumbs', best: 'Grinding, steeping and ice cream', kept: 'Just the tips' },
  { id: 'pushal', origin: 'Persian saffron cut', cut: 'tail', group: 'yellow',
    short: 'Red with a little yellow left on. A good thread for every day.',
    long: 'Cut a little lower, so each red thread keeps a short yellow tail. The tail adds scent more than colour, and it makes a good everyday saffron.',
    looks: 'Long red threads with yellow ends', best: 'Everyday rice, stews and tea', kept: 'The red and a little yellow' },
  { id: 'lacha', origin: 'Kashmiri saffron', cut: 'whole', group: 'yellow',
    short: 'Left on its pale stem, so you can see the whole thread.',
    long: 'Kashmiri saffron with the pale stem left on. You see the whole thread from red tip to yellow end, so you know what you are buying.',
    looks: 'Long, loose, red running to pale yellow', best: 'Whole in milk, kehwa and broths', kept: 'The whole thread' },
  { id: 'dasteh', origin: 'Persian saffron cut', cut: 'whole', group: 'yellow',
    short: 'Whole threads laid side by side and tied into small bundles.',
    long: 'Dasteh means bunch. Whole threads are laid side by side, red ends together, dried, and tied into small bundles.',
    looks: 'Tied bundles, red at one end, pale at the other', best: 'Gifts, and cooks who like to trim their own', kept: 'The whole thread' },
];
