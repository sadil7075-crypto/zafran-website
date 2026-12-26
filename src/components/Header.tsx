'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Lang, Slug } from '@/data/types';
import { digits } from '@/i18n/digits';
import { say } from '@/i18n/live';
import { countOf, useBasket } from '@/lib/basket';
import { link, slugOf } from '@/lib/links';
import { Mark, OtherName } from './Basics';
import { NavLink } from './NavLink';

type Named = { to: Slug; text: string };
export type HeaderText = { skip: string; language: string; shop: string; home: string; zafran: string; mainMenu: string; saffron: string; contact: string; basket: string; pages: Named[]; help: Named[] };
type Props = { lang: Lang; text: HeaderText };

const languages: { lang: Lang; short: string; name: string }[] = [{ lang: 'en', short: 'EN', name: 'English' }, { lang: 'fa', short: 'فا', name: 'فارسی' }];

function Count({ lang }: { lang: Lang }) {
  const n = countOf(useBasket());
  return <em className="count" hidden={!n}>{digits(lang, n)}</em>;
}

/** Skip link, header and full-screen menu. A new page starts with a fresh header, as if it had just been loaded. */
export function Header(props: Props) {
  const pathname = usePathname();
  const shown = useRef(pathname);
  // after moving inside the site, the keyboard and screen reader start at the new page, not at the link that was used
  useEffect(() => {
    if (shown.current === pathname) return;
    shown.current = pathname;
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);
  return <PageHeader key={pathname} {...props} slug={slugOf(pathname)} />;
}

function PageHeader({ lang, text, slug }: Props & { slug: Slug }) {
  const [open, setOpen] = useState(false);
  const [place, setPlace] = useState<'' | ' bar' | ' away'>('');
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    document.body.classList.toggle('open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    addEventListener('keydown', onKey);
    return () => { removeEventListener('keydown', onKey); document.body.classList.remove('open'); };
  }, [open]);

  // stays with the flower, hides while reading down, returns on the way up
  useEffect(() => {
    let was = scrollY;
    const onScroll = () => {
      const y = scrollY, flower = document.querySelector<HTMLElement>('[data-wheel]');
      const free = flower?.offsetHeight ? flower.offsetHeight - innerHeight : 40;
      if (y <= free) setPlace('');
      else if (Math.abs(y - was) > 4) setPlace(y < was ? ' bar' : ' away');
      was = y;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  const basket = <>{`${text.basket} `}<Count lang={lang} /></>;
  return (
    <>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>{text.skip}</a>
      <header className={`top${place}`}>
        <div className="lead-in">
          <div className="langs" role="group" aria-label={text.language}>
            {languages.map((l) => <a key={l.lang} className="lg" lang={l.lang} hrefLang={l.lang} title={l.name} aria-current={l.lang === lang ? 'true' : undefined} href={link(l.lang, slug)}>{l.short}</a>)}
          </div>
          <nav aria-label={text.shop}>
            <NavLink lang={lang} to="saffron" className="pill wideonly">{text.saffron}</NavLink>
            <NavLink lang={lang} to="contact" className="pill wideonly">{text.contact}</NavLink>
            <NavLink lang={lang} to="basket" className="pill phone">{basket}</NavLink>
          </nav>
        </div>
        <Link className="logo" href={link(lang, 'home')} aria-label={text.home}><Mark /><b>{text.zafran}</b><OtherName lang={lang} name={{ en: 'Zafran', fa: 'زعفران' }} /></Link>
        <div>
          <NavLink lang={lang} to="basket" className="pill wideonly">{basket}</NavLink>
          <button className="pill menu" ref={button} aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}><span>{say(lang, open ? 'Close' : 'Menu')}</span><i className="dia" /></button>
        </div>
      </header>
      <nav id="menu" className="over" aria-label={text.mainMenu} hidden={!open}>
        <ul>{text.pages.map((p) => <li key={p.to}><NavLink lang={lang} to={p.to} onClick={close}>{p.text}</NavLink></li>)}</ul>
        <p>{text.help.map((p) => <NavLink key={p.to} lang={lang} to={p.to} onClick={close}>{p.text}</NavLink>)}</p>
      </nav>
    </>
  );
}
