// Every page of the site: what it is called, how it is described to search engines, and what it shows.
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { products } from '@/data/products';
import { recipes } from '@/data/recipes';
import { siteUrl } from '@/data/shop-details';
import type { Lang, Slug } from '@/data/types';
import type { Text } from '@/i18n';
import { link } from '@/lib/links';
import { pageIn, type Page } from '@/lib/page';
import { isSet } from '@/lib/shop';
import { BasketPage } from './BasketPage';
import { Contact } from './Contact';
import { Guide } from './Guide';
import { Home } from './Home';
import { Delivery, NotFound, Privacy } from './Policies';
import { Product } from './Product';
import { Questions } from './Questions';
import { Recipe, Recipes } from './Recipes';
import { Saffron } from './Saffron';
import { Story } from './Story';

type View = { name: (page: Page) => string; about: (page: Page) => string; show: (page: Page) => ReactNode };
const view = (name: Text, about: Text, Show: (props: { page: Page }) => ReactNode): View => ({ name: ({ t }) => t(name), about: ({ t }) => t(about), show: (page) => <Show page={page} /> });

const views = {
  home: view('Zafran: saffron in six grades', 'Six grades of saffron, from the red tips to the whole thread. See each one by weight and ask to order.', Home),
  saffron: view('Saffron', 'All six grades of saffron, side by side: Mongra, Negin, Sargol, Pushal, Lacha and Dasteh.', Saffron),
  ...Object.fromEntries(products.map((p) => [p.id, {
    name: ({ t, name }) => t('{n} saffron', { n: name(p.id) }),
    about: ({ t, name }) => `${name(p.id)}: ${t(p.short)}`,
    show: (page) => <Product page={page} product={p} />,
  } satisfies View])),
  recipes: view('Recipes', 'Kehwa, saffron rice and saffron milk: three simple ways to use saffron.', Recipes),
  ...Object.fromEntries(recipes.map((r) => [r.id, view(r.title, r.intro, ({ page }) => <Recipe page={page} recipe={r} />)])),
  guide: view('How to use saffron', 'How much saffron to use, how to steep it, how to spot a fake and how to store it.', Guide),
  story: view('Our story', 'Where saffron comes from, and who is behind this shop.', Story),
  questions: view('Questions', 'Answers about grades, ordering, storage, delivery and returns.', Questions),
  contact: view('Contact', 'Ask about a grade, an order or wholesale saffron.', Contact),
  basket: view('Basket', 'Your saffron order request.', BasketPage),
  delivery: view('Delivery and returns', 'How delivery and returns work.', Delivery),
  privacy: view('Privacy', 'What this site keeps and why.', Privacy),
  '404': view('Page not found', 'This page does not exist.', NotFound),
} as Record<Slug, View>;

export function metadataFor(lang: Lang, slug: Slug): Metadata {
  const page = pageIn(lang), title = views[slug].name(page), description = views[slug].about(page);
  return {
    title: slug === 'home' ? title : `${title} | ${page.t('Zafran')}`, description, openGraph: { title, description },
    ...(slug === '404' && { robots: { index: false } }),
  };
}

/** One page, with the links that tell search engines about its other language. */
export function PageView({ lang, slug }: { lang: Lang; slug: Slug }) {
  const address = (l: Lang) => (isSet(siteUrl) ? siteUrl.replace(/\/+$/, '') : '') + link(l, slug);
  return (
    <>
      {slug !== '404' && <>
        <link rel="alternate" hrefLang="en" href={address('en')} />
        <link rel="alternate" hrefLang="fa" href={address('fa')} />
        <link rel="alternate" hrefLang="x-default" href={address('en')} />
      </>}
      {views[slug].show(pageIn(lang))}
    </>
  );
}
