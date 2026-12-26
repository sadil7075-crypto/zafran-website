import { gradeName } from '@/data/grades';
import type { GradeId, Lang, Slug, Two } from '@/data/types';
import { translator, type T } from '@/i18n';
import { link } from './links';

/** What every server component needs to know about the language it is drawn in. */
export type Page = { lang: Lang; t: T; to: (slug: Slug) => string; name: (id: GradeId) => string };
export const pageIn = (lang: Lang): Page => ({ lang, t: translator(lang), to: (slug) => link(lang, slug), name: (id) => gradeName[id][lang] });
/** The same name in the other language, set small beside the main one. */
export const other = (lang: Lang, name: Two) => (lang === 'fa' ? { lang: 'en', dir: 'ltr', text: name.en } : { lang: 'fa', dir: 'rtl', text: name.fa });
