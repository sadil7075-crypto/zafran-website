'use client';
import { usePathname } from 'next/navigation';
import { link, slugOf } from '@/lib/links';

/** The open page in both languages. A plain link, so the page starts again in the right direction. */
export function Languages() {
  const slug = slugOf(usePathname());
  return <p><a href={link('en', slug)} lang="en" dir="ltr" hrefLang="en">English</a><a href={link('fa', slug)} lang="fa" dir="rtl" hrefLang="fa">فارسی</a></p>;
}
