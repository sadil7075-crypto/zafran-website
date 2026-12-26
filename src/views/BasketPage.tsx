import { Basket } from '@/components/Basket';
import { Button } from '@/components/Basics';
import { Field } from '@/components/MessageForm';
import type { Page } from '@/lib/page';

export function BasketPage({ page }: { page: Page }) {
  const { t } = page;
  return (
    <Basket lang={page.lang} title={t('Basket')} ask={t('Ask to order')} ready={t('Your message is ready')} label={t('Your message')}
      empty={<><p className="short">{t('Your basket is empty.')}</p><Button page={page} to="saffron">{t('See the six grades')}</Button></>}>
      <h2 className="mid-h">{t('Ask to order')}</h2>
      <p>{t('We reply to confirm the price, delivery and payment. Nothing is charged on this site.')}</p>
      <Field id="b-name" label={t('Your name')} autoComplete="name" required />
      <Field id="b-reach" label={t('Email or phone')} required />
      <Field id="b-place" label={t('Town or city for delivery')} autoComplete="address-level2" required />
      <Field id="b-note" label={t('Anything else? (optional)')} area />
      <button className="btn">{t('Write my order request')}</button>
    </Basket>
  );
}
