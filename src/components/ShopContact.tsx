import type { ReactNode } from 'react';
import { digits, plainDigits } from '@/i18n/digits';
import type { Page } from '@/lib/page';
import { email, whatsapp } from '@/lib/shop';

// The real number or address once it is in shop-details.ts, the placeholder until then.
// A phone number always reads left to right, also inside Persian text.
export const WhatsAppText = ({ page }: { page: Page }) => (whatsapp ? <span dir="ltr">{digits(page.lang, whatsapp)}</span> : page.t('[WhatsApp number]'));
export const EmailText = ({ page }: { page: Page }) => email ?? page.t('[Email address]');

/** A large button for one way to reach the shop. Until the detail is filled in there is nothing to open, so it is not a link yet. */
function Way({ href, main, title, icon, children }: { href: string | null; main?: boolean; title: string; icon: ReactNode; children: ReactNode }) {
  const className = main ? 'way main' : 'way';
  const inside = <><svg viewBox="0 0 30 30" aria-hidden="true">{icon}</svg><span><b>{title}</b><small>{children}</small></span></>;
  return href ? <a className={className} href={href}>{inside}<i aria-hidden="true">→</i></a> : <div className={className}>{inside}</div>;
}

export const Ways = ({ page }: { page: Page }) => (
  <div className="ways">
    <Way main title={page.t('WhatsApp')} href={whatsapp && `https://wa.me/${plainDigits(whatsapp).replace(/\D/g, '')}`}
      icon={<path d="M5 4.5H25Q27.5 4.5 27.5 7V18.5Q27.5 21 25 21H14.5L8 26.5V21H5Q2.5 21 2.5 18.5V7Q2.5 4.5 5 4.5ZM8.5 10.5H21.5M8.5 15H17" />}><WhatsAppText page={page} /></Way>
    <Way title={page.t('Email')} href={email && `mailto:${email}`}
      icon={<path d="M5 6H25Q27.5 6 27.5 8.5V21.5Q27.5 24 25 24H5Q2.5 24 2.5 21.5V8.5Q2.5 6 5 6ZM3.5 8L15 17L26.5 8" />}><EmailText page={page} /></Way>
  </div>
);
