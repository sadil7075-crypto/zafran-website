import { digits } from '@/i18n/digits';
import type { Page } from '@/lib/page';
import { email, whatsapp } from '@/lib/shop';

// The real number or address once it is in shop-details.ts, the placeholder until then.
// A phone number always reads left to right, also inside Persian text.
export const WhatsAppText = ({ page }: { page: Page }) => (whatsapp ? <span dir="ltr">{digits(page.lang, whatsapp)}</span> : page.t('[WhatsApp number]'));
export const EmailText = ({ page }: { page: Page }) => email ?? page.t('[Email address]');
