export type Lang = 'en' | 'fa';
/** One text in both languages. */
export type Two = Record<Lang, string>;
export type GradeId = 'mongra' | 'negin' | 'sargol' | 'pushal' | 'lacha' | 'dasteh';
export type Weight = 1 | 2 | 5;
export type RecipeId = 'kehwa' | 'saffron-rice' | 'saffron-milk';
export type Slug = 'home' | 'saffron' | GradeId | 'recipes' | RecipeId | 'guide' | 'story' | 'questions' | 'contact' | 'basket' | 'delivery' | 'privacy' | '404';
