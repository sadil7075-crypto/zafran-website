'use client';
import type { ReactNode } from 'react';
import { gradeName } from '@/data/grades';
import type { Lang } from '@/data/types';
import { digits } from '@/i18n/digits';
import { say } from '@/i18n/live';
import { changeQuantity, removeFromBasket, useBasket } from '@/lib/basket';
import { amount } from '@/lib/shop';
import { MessageForm } from './MessageForm';

type Props = { lang: Lang; title: string; ask: string; ready: string; label: string; empty: ReactNode; children: ReactNode };

/** The basket beside a picture, and the order form under it. ask: the button to the form. empty: shown when there is nothing in it. children: the form's fields. */
export function Basket({ lang, title, ask, ready, label, empty, children }: Props) {
  const saved = useBasket(), items = saved ?? [], last = items.at(-1);
  // unseen until the basket has been read, so a full basket never says "empty" for a moment
  const wait = saved ? undefined : { visibility: 'hidden' as const };
  return (
    <>
      <section className={last ? 'hero prod tray full' : 'hero prod tray'}>
        <div className="sell">
          <h1 className="title">{title}</h1>
          <div className="lines">
            {items.map(({ id, w, q }) => {
              const n = gradeName[id][lang], v = { n, w };
              return (
                <div className="ln" key={`${id}-${w}`}>
                  <img src={`/img/${id}-${w}.webp`} alt="" width={120} height={120} />
                  <div><b>{n}</b><span>{say(lang, '{w} g pack', v)}</span></div>
                  <div className="qty">
                    <button type="button" aria-label={say(lang, 'One less {n}, {w} g', v)} onClick={() => changeQuantity(id, w, -1)}>−</button>
                    <span>{digits(lang, q)}</span>
                    <button type="button" aria-label={say(lang, 'One more {n}, {w} g', v)} onClick={() => changeQuantity(id, w, 1)}>+</button>
                  </div>
                  <span className="sum">{amount(lang, id, w, q)}</span>
                  <button type="button" className="rm" aria-label={say(lang, 'Remove {n}, {w} g', v)} onClick={() => removeFromBasket(id, w)}>{say(lang, 'Remove')}</button>
                </div>
              );
            })}
          </div>
          <div className="none" hidden={!!last} style={wait}>{empty}</div>
          {last && <p className="acts"><a className="btn" href="#order">{ask}</a></p>}
        </div>
        {/* the last pack in the list, or a pile when there is none */}
        <div className="view"><img className="pile on" src={last ? `/img/${last.id}-${last.w}.webp` : '/img/lacha-5.webp'} alt="" width={820} height={820} style={wait} /></div>
      </section>
      <section className="wrap order" id="order" hidden={!last}>
        <MessageForm lang={lang} hidden={!last} title={ready} messageLabel={label}
          write={(a) => ({
            subject: say(lang, 'Saffron order request'),
            text: `${say(lang, 'Hello, I would like to order:')}\n${items.map(({ id, w, q }) => '- ' + say(lang, '{q} x {n}, {w} g', { q, n: gradeName[id][lang], w })).join('\n')}\n\n${say(lang, 'Deliver to:')} ${a['b-place']}\n${say(lang, 'Name:')} ${a['b-name']}\n${say(lang, 'Reply to:')} ${a['b-reach']}${a['b-note'] ? `\n${say(lang, 'Note:')} ${a['b-note']}` : ''}`,
          })}>
          {children}
        </MessageForm>
      </section>
    </>
  );
}
