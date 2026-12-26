import type { Lang } from '@/data/types';

const persian = '۰۱۲۳۴۵۶۷۸۹';
/** Writes numbers with Persian digits on the Persian site. */
export const digits = (lang: Lang, s: string | number) => (lang === 'fa' ? String(s).replace(/\d/g, (d) => persian[+d]) : String(s));
/** Turns Persian digits back into 0-9, for checking and dialling phone numbers. */
export const plainDigits = (s: string) => s.replace(/[۰-۹]/g, (d) => String(persian.indexOf(d)));
export type Values = Record<string, string | number>;
export const fill = (s: string, values: Values = {}) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(values[k]));
