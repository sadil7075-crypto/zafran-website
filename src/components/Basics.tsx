// Small pieces used on many pages.
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Lang, Slug, Two } from '@/data/types';
import { other, type Page } from '@/lib/page';

export const Dia = () => <i className="dia" aria-hidden="true" />;

export const Mark = () => (
  <svg className="mark" viewBox="0 0 64 44" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round">
      <path d="M32 42C31 28 24 14 10 8" />
      <path d="M32 42C32 26 32 14 32 3" />
      <path d="M32 42C33 28 40 14 54 8" />
    </g>
  </svg>
);

export function OtherName({ lang, name, className = 'nat' }: { lang: Lang; name: Two; className?: string }) {
  const o = other(lang, name);
  return <span className={className} lang={o.lang} dir={o.dir}>{o.text}</span>;
}

export const Button = ({ page, to, children, className = 'btn' }: { page: Page; to: Slug; children: ReactNode; className?: string }) => (
  <Link className={className} href={page.to(to)}>{children}</Link>
);

/** The page title, and a picture under it on some pages. */
export const Head = ({ title, children }: { title: ReactNode; children?: ReactNode }) => (
  <header className="head"><h1 className="title">{title}</h1>{children}</header>
);

export const Statement = ({ children }: { children: ReactNode }) => (
  <section className="say wrap"><Dia /><p>{children}</p><Dia /></section>
);
