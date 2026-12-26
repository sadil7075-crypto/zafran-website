// Small pieces used on many pages.
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Lang, Slug, Two } from '@/data/types';
import { other, type Page } from '@/lib/page';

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

type OpeningProps = {
  title: ReactNode; text: string;
  /** A short line above the title. */
  above?: string;
  /** A photograph from public/img, or something drawn with one. */
  picture: string | ReactNode;
  /** An extra class on the picture side: a background colour, or tied and lined, which set the size of two photographs. */
  look?: string;
  /** The buttons, and anything that goes above them. */
  children?: ReactNode;
};

/** The first screen of a page: the title, one sentence and the buttons on one side, a picture on the other. */
export const Opening = ({ title, text, above, picture, look, children }: OpeningProps) => (
  <section className="hero prod">
    <div className="sell">
      {above && <p className="of serif">{above}</p>}
      <h1 className="title">{title}</h1>
      <p className="short">{text}</p>
      {children}
    </div>
    <div className={look ? `view ${look}` : 'view'}>
      {typeof picture === 'string' ? <img className="pile on" src={`/img/${picture}.webp`} alt="" width={1000} height={1000} fetchPriority="high" /> : picture}
    </div>
  </section>
);
