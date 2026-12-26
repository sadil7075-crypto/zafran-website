import { grades } from '@/data/grades';
import type { Lang, RecipeId, Slug } from '@/data/types';

const recipeIds: RecipeId[] = ['kehwa', 'saffron-rice', 'saffron-milk'];
/** Every page except the home page and the not-found page. */
export const slugs: Slug[] = ['saffron', ...grades.map((g) => g.id), 'recipes', ...recipeIds, 'guide', 'story', 'questions', 'contact', 'basket', 'delivery', 'privacy'];

export const link = (lang: Lang, slug: Slug) => (lang === 'fa' ? '/fa' : '') + (slug === 'home' ? '' : `/${slug}`) || '/';

/** Which page an address shows. Unknown addresses show the not-found page. */
export function slugOf(pathname: string): Slug {
  const rest = pathname.replace(/^\/fa(?=\/|$)/, '').replace(/^\/|\/$/g, '');
  return rest === '' ? 'home' : (slugs.find((s) => s === rest) ?? '404');
}
