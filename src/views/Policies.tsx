import Link from 'next/link';
import { Button, Opening } from '@/components/Basics';
import { ownerText } from '@/data/shop-details';
import type { Page } from '@/lib/page';

export function Delivery({ page }: { page: Page }) {
  const { t } = page;
  return (
    <>
      <Opening title={<>{t('Delivery')}<br />{t('& returns')}</>} text={t('Your basket sends us a request, not a payment. We reply to confirm the price, the delivery cost and how to pay.')} picture="dasteh-5" look="tied">
        <p className="acts"><Button page={page} to="contact">{t('Ask us')}</Button></p>
      </Opening>
      <section className="wrap text">
        <h2>{t('Delivery')}</h2><p>{t(ownerText.deliveryPolicy)}</p>
        <h2>{t('Returns')}</h2><p>{t(ownerText.returnsPolicy)}</p>
        <h2>{t('If something is wrong')}</h2><p>{`${t('Send us a photo and your order details through the')} `}<Link href={page.to('contact')}>{t('contact page')}</Link>.</p>
      </section>
    </>
  );
}

export function Privacy({ page }: { page: Page }) {
  const { t } = page;
  return (
    <>
      <Opening title={t('Privacy')} text={t('What this site keeps and why.')} picture="sargol-5">
        <p className="acts"><Button page={page} to="contact">{t('Ask us')}</Button></p>
      </Opening>
      <section className="wrap text">
        <h2>{t('What this site keeps')}</h2><p>{t('Your basket is saved in your own browser so it is still there when you come back. It is not sent to us until you send an order request.')}</p>
        <h2>{t('When you write to us')}</h2><p>{t('We see your name, your contact details and your message. We use them to answer you and to handle your order.')}</p>
        <h2>{t('How long we keep it')}</h2><p>{t(ownerText.keepingData)}</p>
      </section>
    </>
  );
}

export const NotFound = ({ page }: { page: Page }) => (
  <Opening title={page.t('Not here')} text={page.t('That page does not exist. The saffron does.')} picture="mongra-1">
    <p className="acts"><Button page={page} to="saffron">{page.t('See the six grades')}</Button></p>
  </Opening>
);
