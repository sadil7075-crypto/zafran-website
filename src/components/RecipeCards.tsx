import Link from 'next/link';
import { recipes } from '@/data/recipes';
import type { RecipeId } from '@/data/types';
import type { Page } from '@/lib/page';

/** The recipe cards. except: leave out the recipe of this page. */
export const RecipeCards = ({ page, except }: { page: Page; except?: RecipeId }) => (
  <div className={except ? 'rgrid two' : 'rgrid'}>
    {recipes.map((r, i) => r.id !== except && (
      <Link key={r.id} className={`rcard c${i}`} href={page.to(r.id)}>
        <img src={`/img/${r.use}-1.webp`} alt="" width={820} height={820} loading="lazy" />
        <h3>{page.t(r.name)}</h3>
        <p>{page.t(r.intro)}</p>
        <span>{page.t(r.card)}</span>
      </Link>
    ))}
  </div>
);
