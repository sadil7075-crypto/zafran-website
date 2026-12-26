import type { Text } from '@/i18n';
import type { GradeId, RecipeId } from './types';

/** card: the line on the recipe cards. serves: the same facts the other way round, on the recipe page. */
export type Recipe = { id: RecipeId; name: Text; title: Text; card: Text; serves: Text; use: GradeId; intro: Text; need: Text[]; steps: Text[] };

export const recipes: Recipe[] = [
  { id: 'kehwa', name: 'Kehwa', title: 'Kehwa recipe', card: '15 minutes, 4 cups', serves: '4 cups, 15 minutes', use: 'mongra',
    intro: 'Kashmiri green tea with saffron, cardamom and almonds.',
    need: ['A pinch of saffron, steeped', '4 cups of water', '2 teaspoons of green tea', '3 green cardamom pods, cracked', '1 small stick of cinnamon', '1 tablespoon of slivered almonds', 'Honey or sugar'],
    steps: ['Simmer the water with the cardamom and cinnamon for five minutes.', 'Take it off the heat, add the tea and leave it for two minutes.', 'Strain, then stir in the saffron with its liquid.', 'Pour over the almonds and sweeten to taste.'] },
  { id: 'saffron-rice', name: 'Saffron rice', title: 'Saffron rice recipe', card: '45 minutes, 4 people', serves: '4 people, 45 minutes', use: 'negin',
    intro: 'White basmati with a layer of gold through the top.',
    need: ['A generous pinch of saffron, steeped', '2 cups of basmati, rinsed and soaked', '3 tablespoons of butter or ghee', 'Salt'],
    steps: ['Boil the rice in plenty of salted water until it is almost done, then drain.', 'Melt half the butter in the pot, pile the rice back in and dot with the rest.', 'Cover with a cloth and lid and steam on low for 25 minutes.', 'Mix a cup of the rice with the saffron and spoon it over the top.'] },
  { id: 'saffron-milk', name: 'Saffron milk', title: 'Saffron milk recipe', card: '10 minutes, 2 cups', serves: '2 cups, 10 minutes', use: 'lacha',
    intro: 'Warm milk for the end of the day, with whole threads left in.',
    need: ['A pinch of whole saffron threads', '2 cups of milk', '2 green cardamom pods, cracked', 'Honey or sugar'],
    steps: ['Warm the milk with the cardamom until it steams.', 'Add the threads and keep it warm, not boiling, for five minutes.', 'Take out the pods, sweeten and drink.'] },
];
