import type { ReactNode } from 'react';
import { fontClasses } from '@/app/fonts';
import '@/app/globals.css';
import type { Lang } from '@/data/types';
import { pageIn } from '@/lib/page';
import { Footer, mainPages } from './Footer';
import { Header } from './Header';

/** The whole document around a page: language, direction, fonts, header, menu and footer. */
export function Shell({ lang, children }: { lang: Lang; children: ReactNode }) {
  const page = pageIn(lang), { t } = page, dir = lang === 'fa' ? 'rtl' : 'ltr';
  return (
    <html lang={lang} dir={dir} className={fontClasses}>
      <body>
        <div className="site" lang={lang} dir={dir}>
          <Header lang={lang} text={{
            skip: t('Skip to content'), language: t('Language'), shop: t('Shop'), home: t('Zafran, home'), zafran: t('Zafran'), mainMenu: t('Main menu'),
            saffron: t('Saffron'), contact: t('Contact'), basket: t('Basket'),
            pages: mainPages.map(([to, text]) => ({ to, text: t(text) })),
            help: [{ to: 'contact', text: t('Contact') }, { to: 'questions', text: t('Questions') }, { to: 'delivery', text: t('Delivery') }, { to: 'basket', text: t('Basket') }],
          }} />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer page={page} />
        </div>
      </body>
    </html>
  );
}
