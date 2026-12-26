import type { Lang } from '@/data/types';
import { digits, fill, type Values } from './digits';
import { faLive } from './fa-live';

export type LiveText = keyof typeof faLive;
/** Text for client components: English in, the page's language out. */
export const say = (lang: Lang, text: LiveText, values?: Values) => digits(lang, fill(lang === 'fa' ? faLive[text] : text, values));
