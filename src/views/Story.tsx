import { Button } from '@/components/Basics';
import { Steps } from '@/components/Steep';
import { ownerText } from '@/data/shop-details';
import type { Text } from '@/i18n';
import type { Page } from '@/lib/page';

const facts: [string, Text][] = [
  ['3', 'red threads in each flower'],
  ['170', 'flowers, more or less, for one gram'],
  ['500', 'threads in a gram of all-red saffron, roughly'],
];
const harvest: [Text, Text][] = [
  ['Pick', 'The flowers are gathered early in the day, before the sun wilts them.'],
  ['Part', 'The three threads are lifted out of each flower by hand.'],
  ['Dry', 'They are dried gently, and lose most of their weight.'],
  ['Cut', 'The pale stem is trimmed, or left on. That sets the grade.'],
];

export function Story({ page }: { page: Page }) {
  const { t } = page;
  return (
    <>
      <section className="hero story">
        <img className="strand" src="/img/hero.webp" alt={t('Three red saffron threads joined to one pale stem')} width={2000} height={846} />
        <div className="tell">
          <h1 className="title">{t('Our story')}</h1>
          <div><p>{t('Saffron is the dried heart of a small purple crocus. It flowers for a few weeks in autumn, and the threads are still mostly picked by hand.')}</p><Button page={page} to="contact">{t('Get in touch')}</Button></div>
        </div>
      </section>
      <section className="wrap facts">{facts.map(([n, text]) => <div key={n}><b>{t({ en: n, fa: n })}</b><p>{t(text)}</p></div>)}</section>
      <section className="harv"><div className="wrap"><h2 className="big">{t('From flower to jar')}</h2><Steps page={page} steps={harvest} /></div></section>
      <section className="wrap who">
        <h2 className="big">{t('Who we are')}</h2>
        <p>{t(ownerText.whoWeAre)}</p>
        <Button page={page} to="contact">{t('Get in touch')}</Button>
      </section>
    </>
  );
}
