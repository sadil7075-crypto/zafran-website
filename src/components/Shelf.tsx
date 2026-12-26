import { gradeName } from '@/data/grades';
import type { Product } from '@/data/products';
import { other, type Page } from '@/lib/page';
import { amount } from '@/lib/shop';
import { Card, type CardText } from './Card';

export const cardText = (page: Page, p: Product): CardText => ({
  id: p.id, group: p.group, href: page.to(p.id), name: page.name(p.id), other: other(page.lang, gradeName[p.id]), alt: page.t('A pile of {n} saffron', { n: page.name(p.id) }),
});

/** A titled row of grades. */
export const Shelf = ({ page, title, list }: { page: Page; title: string; list: Product[] }) => (
  <section className="others wrap">
    <h2 className="big">{title}</h2>
    <div className="shelf" style={{ '--n': list.length }}>
      {list.map((p) => <Card key={p.id} card={cardText(page, p)} price={amount(page.lang, p.id, 1)} />)}
    </div>
  </section>
);
