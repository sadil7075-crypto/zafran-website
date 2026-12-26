'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { MouseEventHandler, ReactNode } from 'react';
import type { Lang, Slug } from '@/data/types';
import { link, slugOf } from '@/lib/links';

/** A link in the header, menu or footer. It is marked when its page is open. */
export function NavLink({ lang, to, className, onClick, children }: { lang: Lang; to: Slug; className?: string; onClick?: MouseEventHandler; children: ReactNode }) {
  const here = slugOf(usePathname()) === to;
  return <Link className={className} href={link(lang, to)} aria-current={here ? 'page' : undefined} onClick={onClick}>{children}</Link>;
}
