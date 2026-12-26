import { Markazi_Text, Vazirmatn } from 'next/font/google';
import localFont from 'next/font/local';

// adjustFontFallback is off everywhere: its stand-in fonts would draw the arrows and diamonds differently from the original.

const markazi = Markazi_Text({ weight: ['400', '500'], subsets: ['arabic'], display: 'swap', adjustFontFallback: false, variable: '--font-markazi' });
const vazirmatn = Vazirmatn({ weight: ['400', '600'], subsets: ['arabic'], display: 'swap', adjustFontFallback: false, variable: '--font-vazirmatn' });

// Belleza and Albert Sans are the same files the original site got from Google Fonts on Windows (free, SIL Open Font License).
// next/font/google fetches a version without the hinting that keeps small text sharp on Windows.
// There is one file per alphabet; globals.css joins them again as --font-belleza and --font-albert.
const bellezaLatin = localFont({
  src: [{ path: './belleza-latin.woff2', weight: '400' }],
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
  display: 'swap', adjustFontFallback: false, preload: true, variable: '--font-belleza-latin',
});
const bellezaLatinExt = localFont({
  src: [{ path: './belleza-latin-ext.woff2', weight: '400' }],
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
  display: 'swap', adjustFontFallback: false, preload: false, variable: '--font-belleza-latin-ext',
});
const albertLatin = localFont({
  src: [{ path: './albert-latin.woff2', weight: '400' }, { path: './albert-latin.woff2', weight: '600' }],
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
  display: 'swap', adjustFontFallback: false, preload: true, variable: '--font-albert-latin',
});
const albertLatinExt = localFont({
  src: [{ path: './albert-latin-ext.woff2', weight: '400' }, { path: './albert-latin-ext.woff2', weight: '600' }],
  declarations: [{ prop: 'unicode-range', value: 'U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF' }],
  display: 'swap', adjustFontFallback: false, preload: false, variable: '--font-albert-latin-ext',
});
/** next/font gives fonts names of its own, so the style sheet only uses these variables. */
export const fontClasses = [markazi, vazirmatn, bellezaLatin, bellezaLatinExt, albertLatin, albertLatinExt].map((f) => f.variable).join(' ');
