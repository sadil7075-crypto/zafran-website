import { ContactForm } from '@/components/ContactForm';
import { Field } from '@/components/MessageForm';
import { Ways } from '@/components/ShopContact';
import { shop } from '@/data/shop-details';
import type { Text } from '@/i18n';
import type { Page } from '@/lib/page';

const topics: Text[] = ['Help me choose a grade', 'An order', 'A gift', 'Wholesale or restaurant supply', 'Something else'];

export function Contact({ page }: { page: Page }) {
  const { t } = page;
  return (
    <section className="contact">
      <div className="reach">
        <div>
          <h1 className="title">{t('Contact')}</h1>
          <p className="serif lead">{t('Ask us about a grade, an order or a gift.')}</p>
          <Ways page={page} />
        </div>
        <dl className="where">
          <div><dt>{t('Shop')}</dt><dd>{t(shop.address)}</dd></div>
          <div><dt>{t('Open')}</dt><dd>{t(shop.hours)}</dd></div>
        </dl>
      </div>
      <div className="desk">
        <div className="stem" aria-hidden="true"><img src="/img/hero.webp" alt="" width={2000} height={846} /></div>
        <div className="post"><ContactForm lang={page.lang} ready={t('Your message is ready')} label={t('Your message')}>
          <div className="intro"><h2>{t('Write to us')}</h2><p>{t('This writes the message. You send it on WhatsApp or by email.')}</p></div>
          <Field id="c-name" label={t('Your name')} autoComplete="name" required />
          <Field id="c-reach" label={t('Email or phone')} hint={t('So we can reply to you.')} required />
          <div className="f"><label htmlFor="c-topic">{t('What is it about?')}</label><select id="c-topic" name="c-topic">{topics.map((x) => <option key={x}>{t(x)}</option>)}</select></div>
          <Field id="c-msg" label={t('Your message')} area required />
          <button className="btn">{t('Write my message')}</button>
        </ContactForm></div>
      </div>
    </section>
  );
}
