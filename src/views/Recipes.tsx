import { Button, Opening } from '@/components/Basics';
import { RecipeCards } from '@/components/RecipeCards';
import { Steep } from '@/components/Steep';
import { products } from '@/data/products';
import { recipes, type Recipe as RecipeData } from '@/data/recipes';
import type { Page } from '@/lib/page';

export const Recipes = ({ page }: { page: Page }) => (
  <>
    <section className="hero range">
      <div className="choose">
        <h1 className="title">{page.t('Recipes')}</h1>
        <p className="short">{page.t('Three easy ways to use a pinch. Each one says which grade suits it.')}</p>
      </div>
      <RecipeCards page={page} />
    </section>
    <Steep page={page} id="rec-min" />
  </>
);

export function Recipe({ page, recipe: r }: { page: Page; recipe: RecipeData }) {
  const { t, name } = page, grade = products.find((p) => p.id === r.use)!;
  return (
    <>
      <Opening title={t(r.name)} above={t(r.serves)} text={t(r.intro)} picture={`${r.use}-5`} look={`c${recipes.indexOf(r)}`}>
        <p className="tip">{`${t('We would use')} ${name(r.use)} ${t('here.')} ${t(grade.short)}`}</p>
        <p className="acts"><Button page={page} to={r.use}>{t('See {n}', { n: name(r.use) })}</Button></p>
      </Opening>
      <section className="wrap cook">
        <div className="need">
          <h2 className="mid-h">{t('You need')}</h2>
          <ul>{r.need.map((n) => <li key={n}>{t(n)}</li>)}</ul>
        </div>
        <div>
          <h2 className="mid-h">{t('Method')}</h2>
          <ol>{r.steps.map((s) => <li key={s}>{t(s)}</li>)}</ol>
        </div>
      </section>
      <section className="wrap block"><h2 className="big">{t('More recipes')}</h2><RecipeCards page={page} except={r.id} /></section>
    </>
  );
}
