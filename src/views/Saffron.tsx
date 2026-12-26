import Link from 'next/link';
import { ProductList } from '@/components/ProductList';
import { cardText } from '@/components/Shelf';
import { products } from '@/data/products';
import type { Page } from '@/lib/page';

export function Saffron({ page }: { page: Page }) {
  const { t, to, name } = page;
  const kept = t('What is kept'), looks = t('Looks like'), best = t('Best in');
  return (
    <>
      <section className="hero range">
        <ProductList lang={page.lang} cards={products.map((p) => cardText(page, p))} text={{ show: t('Show'), all: t('All six'), red: t('Only red'), yellow: t('Red and yellow'), weight: t('Weight') }}
          note={<><p className="small">{t('Every pile is drawn to the same scale.')}</p><Link className="btn quiet" href="#compare">{t('Compare all six')}</Link></>}>
          <h1 className="title">{t('Saffron')}</h1>
          <p className="short">{t('Six grades, all from the same flower. The first three keep only the red. The other three keep some of the pale stem as well.')}</p>
        </ProductList>
      </section>
      <section className="wrap block" id="compare">
        <h2 className="big">{t('Side by side')}</h2>
        <div className="scroll">
          <table className="cmp">
            <thead><tr><th>{t('Grade')}</th><th>{kept}</th><th>{looks}</th><th>{best}</th></tr></thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}><td><Link href={to(p.id)}>{name(p.id)}</Link></td><td data-l={kept}>{t(p.kept)}</td><td data-l={looks}>{t(p.looks)}</td><td data-l={best}>{t(p.best)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
