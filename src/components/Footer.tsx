import { shop } from '@/data/shop-details';
import type { Slug } from '@/data/types';
import type { Text } from '@/i18n';
import type { Page } from '@/lib/page';
import { Mark, OtherName } from './Basics';
import { EmailText, WhatsAppText } from './ShopContact';
import { NavLink } from './NavLink';

export const mainPages: [Slug, Text][] = [['home', 'Home'], ['saffron', 'Saffron'], ['recipes', 'Recipes'], ['guide', 'How to use it'], ['story', 'Our story']];
const helpPages: [Slug, Text][] = [['contact', 'Contact'], ['questions', 'Questions'], ['delivery', 'Delivery and returns'], ['privacy', 'Privacy']];

export function Footer({ page }: { page: Page }) {
  const { lang, t } = page;
  const links = (list: [Slug, Text][]) => list.map(([to, text]) => <NavLink key={to} lang={lang} to={to}>{t(text)}</NavLink>);
  return (
    <footer className="foot">
      <p className="word" aria-hidden="true">{t('Zafran')}</p>
      <div className="cols">
        <div><Mark /><OtherName lang={lang} name={{ en: 'Zafran', fa: 'زعفران' }} /></div>
        <nav aria-label={t('Footer')}>{links(mainPages)}</nav>
        <nav aria-label={t('Help')}>{links(helpPages)}</nav>
        <dl>
          <dt>{t('WhatsApp')}</dt><dd><WhatsAppText page={page} /></dd>
          <dt>{t('Email')}</dt><dd><EmailText page={page} /></dd>
          <dt>{t('Shop')}</dt><dd>{t(shop.address)}</dd>
        </dl>
      </div>
      <p className="legal">{t({ en: '© {year} Zafran', fa: '© {year} زعفران' }, { year: new Date().getFullYear() })}</p>
    </footer>
  );
}
