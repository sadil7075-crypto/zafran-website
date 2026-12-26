import Link from 'next/link';
import { recipes } from '@/data/recipes';
import type { RecipeId } from '@/data/types';
import type { Page } from '@/lib/page';

/** The recipe cards: all three in the first section of the recipes page, or, with except, the other two under a recipe. */
export function RecipeCards({ page, except }: { page: Page; except?: RecipeId }) {
  const Name = except ? 'h3' : 'h2';
  return (
    <div className={except ? 'rgrid' : 'trio'}>
      {recipes.map((r, i) => r.id !== except && (
        <Link key={r.id} className={`rcard c${i}`} href={page.to(r.id)}>
          <img src={`/img/${r.use}-${except ? 1 : 2}.webp`} alt="" width={820} height={820} loading={except ? 'lazy' : undefined} />
          <Name>{page.t(r.name)}</Name>
          <p>{page.t(r.intro)}</p>
          <span>{page.t(r.card)}</span>
        </Link>
      ))}
    </div>
  );
}
