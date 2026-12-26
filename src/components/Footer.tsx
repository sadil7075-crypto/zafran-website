import { shop } from '@/data/shop-details';
import type { Slug } from '@/data/types';
import type { Text } from '@/i18n';
import type { Page } from '@/lib/page';
import { Mark, OtherName } from './Basics';
import { Languages } from './Languages';
import { NavLink } from './NavLink';
import { EmailText, WhatsAppText } from './ShopContact';

export const mainPages: [Slug, Text][] = [['home', 'Home'], ['saffron', 'Saffron'], ['recipes', 'Recipes'], ['guide', 'How to use it'], ['story', 'Our story']];
const helpPages: [Slug, Text][] = [['contact', 'Contact'], ['questions', 'Questions'], ['delivery', 'Delivery and returns'], ['privacy', 'Privacy']];

export function Footer({ page }: { page: Page }) {
  const { lang, t } = page;
  const list = (title: Text, pages: [Slug, Text][]) => (
    <nav aria-label={t(title)}><h2>{t(title)}</h2>{pages.map(([to, text]) => <NavLink key={to} lang={lang} to={to}>{t(text)}</NavLink>)}</nav>
  );
  return (
    <footer className="foot">
      <div className="cols">
        <NavLink className="brand" lang={lang} to="home"><Mark /><b>{t('Zafran')}</b><OtherName lang={lang} name={{ en: 'Zafran', fa: 'زعفران' }} /></NavLink>
        {list('Shop', mainPages.slice(1))}
        {list('Help', helpPages)}
        <div>
          <h2>{t('Contact')}</h2>
          <dl>
            <div><dt>{t('WhatsApp')}</dt><dd><WhatsAppText page={page} /></dd></div>
            <div><dt>{t('Email')}</dt><dd><EmailText page={page} /></dd></div>
            <div><dt>{t('Shop')}</dt><dd>{t(shop.address)}</dd></div>
            <div><dt>{t('Open')}</dt><dd>{t(shop.hours)}</dd></div>
          </dl>
        </div>
      </div>
      <div className="legal"><p>{t({ en: '© {year} Zafran', fa: '© {year} زعفران' }, { year: new Date().getFullYear() })}</p><Languages /></div>
    </footer>
  );
}
