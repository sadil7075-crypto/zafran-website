// For server components. Client components use ./live, so the browser is not sent the text of every page.
import type { Lang, Two } from '@/data/types';
import { digits, fill, type Values } from './digits';
import { faLive } from './fa-live';
import { faPages } from './fa-pages';

const fa = { ...faPages, ...faLive };
/** Every English text that has a Persian line. A text without one is a type error, so the build stops. */
export type Text = keyof typeof fa;
export type T = (text: Text | Two, values?: Values) => string;

export const translator = (lang: Lang): T => (text, values) => digits(lang, fill(typeof text === 'string' ? (lang === 'fa' ? fa[text] : text) : text[lang], values));
