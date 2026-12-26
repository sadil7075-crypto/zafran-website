import { Button, Statement } from '@/components/Basics';
import { Cut } from '@/components/Cut';
import { Flower } from '@/components/Flower';
import { FlowerWheel } from '@/components/FlowerWheel';
import { RecipeCards } from '@/components/RecipeCards';
import { Shelf } from '@/components/Shelf';
import { Steep } from '@/components/Steep';
import { products } from '@/data/products';
import type { Page } from '@/lib/page';

export function Home({ page }: { page: Page }) {
  const { t, to, name } = page;
  return (
    <>
      <FlowerWheel title={t('Six grades of saffron, one flower')} previous={t('Previous grade')} next={t('Next grade')}
        petals={products.map((p) => ({ id: p.id, href: to(p.id), name: name(p.id), short: t(p.short), see: t('See {n}', { n: name(p.id) }) }))}>
        <Flower lang={page.lang} />
      </FlowerWheel>
      <Statement>{t('A saffron flower grows three red threads. How much of each thread is kept decides the grade, the colour it gives and the price.')}</Statement>
      <section className="wrap block"><h2 className="big">{t('Where the thread is cut')}</h2><Cut page={page} /></section>
      <Shelf page={page} title={t('The six grades')} list={products} />
      <div className="mid buy">
        <p>{t('Add what you want to your basket and send it to us as an order request. We reply to confirm the price, delivery and payment. Nothing is charged on this site.')}</p>
        <Button page={page} to="saffron">{t('Compare all six')}</Button>
      </div>
      <Steep page={page} id="home-min" />
      <section className="wrap block"><h2 className="big">{t('Put it in the pot')}</h2><RecipeCards page={page} /></section>
      <section className="ask wrap">
        <h2 className="big">{t('Not sure which one?')}</h2>
        <p>{t('Tell us what you are cooking and for how many. We will suggest a grade and a weight.')}</p>
        <Button page={page} to="contact">{t('Ask us')}</Button>
      </section>
    </>
  );
}
