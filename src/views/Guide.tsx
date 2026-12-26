import { Button, Opening } from '@/components/Basics';
import { Steep } from '@/components/Steep';
import type { Text } from '@/i18n';
import type { Page } from '@/lib/page';

const amounts: [Text, Text, Text][] = [
  ['A cup of tea or milk', '5 to 8 threads', 'About 60 cups'],
  ['Rice for four', 'About 20 threads', 'About 25 pots'],
  ['Biryani for eight', 'About 40 threads', 'About 12 pots'],
];

export function Guide({ page }: { page: Page }) {
  const { t } = page;
  return (
    <>
      <Opening title={<>{t('How to')}<br />{t('use it')}</>} text={t('Saffron needs time and a little warmth. Dropped in dry at the end, most of its colour stays in the thread.')}
        picture={<img className="on" src="/img/scatter.webp" alt="" width={2000} height={840} fetchPriority="high" />} look="water">
        <p className="acts"><a className="btn" href="#steep">{t('Let it steep')}</a><a className="btn quiet" href="#amount">{t('How much?')}</a></p>
      </Opening>
      <div id="steep"><Steep page={page} id="gd-min" /></div>
      <section className="wrap block" id="amount">
        <h2 className="big">{t('How much?')}</h2>
        <div className="scroll">
          <table className="cmp amtb">
            <thead><tr><th>{t('For')}</th><th>{t('Use')}</th><th>{t('1 g makes')}</th></tr></thead>
            <tbody>{amounts.map(([dish, use, makes]) => <tr key={dish}><td>{t(dish)}</td><td data-l={t('Use')}>{t(use)}</td><td data-l={t('1 g makes')}>{t(makes)}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mid small">{t('Counted at roughly 500 all-red threads to the gram.')}</p>
      </section>
      <section className="wrap fake">
        <h2 className="big">{t('Real or dyed?')}</h2>
        <div><h3>{t('Real')}</h3><p>{t('The water turns gold slowly, over ten minutes or more. The threads stay red. It smells of hay and honey and tastes slightly bitter.')}</p></div>
        <div className="no"><h3>{t('Dyed')}</h3><p>{t('The water turns red or orange at once. The threads go pale. It may taste sweet, or of nothing much.')}</p></div>
      </section>
      <section className="ask wrap">
        <h2 className="big">{t('Store it well')}</h2>
        <p>{t('Keep it sealed, dry and out of the light. A cupboard is fine. The fridge is not, because it can be damp.')}</p>
        <Button page={page} to="saffron">{t('See the six grades')}</Button>
      </section>
    </>
  );
}
