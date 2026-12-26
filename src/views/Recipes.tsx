import Link from 'next/link';
import { Head, Statement } from '@/components/Basics';
import { RecipeCards } from '@/components/RecipeCards';
import { Steep } from '@/components/Steep';
import { products } from '@/data/products';
import { recipes, type Recipe as RecipeData } from '@/data/recipes';
import type { Page } from '@/lib/page';

export const Recipes = ({ page }: { page: Page }) => (
  <>
    <Head title={page.t('Recipes')} />
    <Statement>{page.t('Three easy ways to use a pinch. Each one says which grade suits it.')}</Statement>
    <section className="wrap"><RecipeCards page={page} /></section>
    <Steep page={page} id="rec-min" />
  </>
);

export function Recipe({ page, recipe: r }: { page: Page; recipe: RecipeData }) {
  const { t, to, name } = page, grade = products.find((p) => p.id === r.use)!;
  return (
    <>
      <Head title={t(r.name)}>
        <div className={`panel r${recipes.indexOf(r)}`}><img src={`/img/${r.use}-5.webp`} alt="" width={820} height={820} /></div>
      </Head>
      <Statement>{t(r.intro)}</Statement>
      <section className="wrap cook">
        <div className="need">
          <h2 className="mid-h">{t('You need')}</h2>
          <p className="serif">{t(r.serves)}</p>
          <ul>{r.need.map((n) => <li key={n}>{t(n)}</li>)}</ul>
        </div>
        <div>
          <h2 className="mid-h">{t('Method')}</h2>
          <ol>{r.steps.map((s) => <li key={s}>{t(s)}</li>)}</ol>
          <p className="use">{`${t('We would use')} `}<Link href={to(r.use)}>{name(r.use)}</Link>{` ${t('here.')} ${t(grade.short)}`}</p>
        </div>
      </section>
      <section className="wrap block"><h2 className="big">{t('More recipes')}</h2><RecipeCards page={page} except={r.id} /></section>
    </>
  );
}
