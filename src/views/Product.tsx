import { OtherName, Statement } from '@/components/Basics';
import { Cut } from '@/components/Cut';
import { Buy, ChosenWeight, Enough, Pile } from '@/components/Product';
import { Shelf } from '@/components/Shelf';
import { gradeName } from '@/data/grades';
import { products, type Product as ProductData } from '@/data/products';
import { labels } from '@/data/shop-details';
import type { Page } from '@/lib/page';

export function Product({ page, product: p }: { page: Page; product: ProductData }) {
  const { t, name } = page, label = labels[p.id];
  return (
    <ChosenWeight lang={page.lang} id={p.id}>
      <section className="prod">
        <div className="ptop">
          <h1 className="title huge">{name(p.id)}</h1>
          <div className="pcol l"><p className="serif">{t(p.origin)}</p><OtherName lang={page.lang} name={gradeName[p.id]} className="nat xl" /></div>
          <Pile />
          <Buy legend={t('Weight')} add={t('Add to basket')} />
        </div>
      </section>
      <Statement>{t(p.long)}</Statement>
      <section className="wrap info">
        <div><h2>{t('Looks like')}</h2><p>{t(p.looks)}</p></div>
        <div><h2>{t('Best in')}</h2><p>{t(p.best)}</p></div>
        <div><h2>{t('How much is this?')}</h2>{p.group === 'red' ? <Enough /> : <p>{t('Use a little more than you would of an all-red grade. The pale stem gives less colour.')}</p>}</div>
        <div><h2>{t('Keep it')}</h2><p>{t('Sealed, dry and out of the light')}</p></div>
      </section>
      <section className="wrap duo">
        <img className="spec" src={`/img/${p.id}-close.webp`} alt={t('{n} threads laid out side by side, enlarged', { n: name(p.id) })} width={1000} height={1000} loading="lazy" />
        <div>
          <h2 className="mid-h">{t('On the label')}</h2>
          <dl>
            <dt>{t('Grown in')}</dt><dd>{t(label.grownIn)}</dd>
            <dt>{t('Picked')}</dt><dd>{t(label.picked)}</dd>
            <dt>{t('Colour strength')}</dt><dd>{`${t(label.colourStrength)}. ${t('The ISO 3632 standard asks for about 200 in its Category I.')}`}</dd>
            <dt>{t('Best before')}</dt><dd>{t(label.bestBefore)}</dd>
          </dl>
        </div>
      </section>
      <section className="wrap block"><h2 className="big">{t(p.kept)}</h2><Cut page={page} product={p} /></section>
      <Shelf page={page} title={t('The other grades')} list={products.filter((q) => q !== p)} />
    </ChosenWeight>
  );
}
