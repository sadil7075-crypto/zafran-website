import type { ReactNode } from 'react';
import { OtherName, Statement } from '@/components/Basics';
import { Cut } from '@/components/Cut';
import { Buy, ChosenWeight, Enough, Pictures } from '@/components/Product';
import { Shelf } from '@/components/Shelf';
import { gradeName } from '@/data/grades';
import { products, type Product as ProductData } from '@/data/products';
import { labels } from '@/data/shop-details';
import type { Page } from '@/lib/page';

export function Product({ page, product: p }: { page: Page; product: ProductData }) {
  const { t, name } = page, label = labels[p.id];
  const facts: [string, ReactNode][] = [
    [t('Looks like'), t(p.looks)], [t('Best in'), t(p.best)],
    [t('How much is this?'), p.group === 'red' ? <Enough /> : t('Use a little more than you would of an all-red grade. The pale stem gives less colour.')],
  ];
  return (
    <ChosenWeight lang={page.lang} id={p.id}>
      <section className="hero prod">
        <div className="sell">
          <p className="of"><span className="serif">{t(p.origin)}</span><OtherName lang={page.lang} name={gradeName[p.id]} /></p>
          <h1 className="title">{name(p.id)}</h1>
          <p className="short">{t(p.short)}</p>
          <Buy legend={t('Weight')} add={t('Add to basket')} />
          <dl className="know">{facts.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <Pictures pile={t('The pile')} near={t('The threads, enlarged')} nearAlt={t('{n} threads laid out side by side, enlarged', { n: name(p.id) })} />
      </section>
      <Statement>{t(p.long)}</Statement>
      {/* on phones these stand here, so the first screen keeps its room for the button */}
      <section className="wrap info">{facts.map(([title, text]) => <div key={title}><h2>{title}</h2><p>{text}</p></div>)}</section>
      <section className="wrap duo">
        <img className="spec" src={`/img/${p.id}-close.webp`} alt={t('{n} threads laid out side by side, enlarged', { n: name(p.id) })} width={1000} height={1000} loading="lazy" />
        <div>
          <h2 className="mid-h">{t('On the label')}</h2>
          <dl>
            <dt>{t('Grown in')}</dt><dd>{t(label.grownIn)}</dd>
            <dt>{t('Picked')}</dt><dd>{t(label.picked)}</dd>
            <dt>{t('Colour strength')}</dt><dd>{`${t(label.colourStrength)}. ${t('The ISO 3632 standard asks for about 200 in its Category I.')}`}</dd>
            <dt>{t('Best before')}</dt><dd>{t(label.bestBefore)}</dd>
            <dt>{t('Keep it')}</dt><dd>{t('Sealed, dry and out of the light')}</dd>
          </dl>
        </div>
      </section>
      <section className="wrap block"><h2 className="big">{t(p.kept)}</h2><Cut page={page} product={p} /></section>
      <Shelf page={page} title={t('The other grades')} list={products.filter((q) => q !== p)} />
    </ChosenWeight>
  );
}
