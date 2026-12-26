import { Button, Head } from '@/components/Basics';
import { Question } from '@/components/Question';
import { faqs } from '@/data/help';
import type { Page } from '@/lib/page';

export const Questions = ({ page }: { page: Page }) => (
  <>
    <Head title={page.t('Questions')} />
    <section className="wrap faq">{faqs.map(([q, a], i) => <Question key={q} id={q} question={page.t(q)} answer={page.t(a)} open={i === 0} />)}</section>
    <section className="ask wrap"><h2 className="big">{page.t('Something else?')}</h2><Button page={page} to="contact">{page.t('Ask us')}</Button></section>
  </>
);
