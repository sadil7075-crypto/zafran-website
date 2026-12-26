'use client';
import type { ReactNode } from 'react';
import { gradeName } from '@/data/grades';
import type { Lang } from '@/data/types';
import { digits } from '@/i18n/digits';
import { say } from '@/i18n/live';
import { changeQuantity, removeFromBasket, useBasket } from '@/lib/basket';
import { amount } from '@/lib/shop';
import { MessageForm } from './MessageForm';

/** The basket and its order form. empty: shown when there is nothing in it. children: the form's fields. */
export function Basket({ lang, ready, label, empty, children }: { lang: Lang; ready: string; label: string; empty: ReactNode; children: ReactNode }) {
  const saved = useBasket(), items = saved ?? [];
  return (
    <section className="wrap basket">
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
      {/* kept invisible until the basket has been read, so a full basket never says "empty" for a moment */}
      <div className="none" hidden={items.length > 0} style={saved ? undefined : { visibility: 'hidden' }}>{empty}</div>
      <MessageForm lang={lang} className="order" hidden={!items.length} title={ready} messageLabel={label}
        write={(a) => ({
          subject: say(lang, 'Saffron order request'),
          text: `${say(lang, 'Hello, I would like to order:')}\n${items.map(({ id, w, q }) => '- ' + say(lang, '{q} x {n}, {w} g', { q, n: gradeName[id][lang], w })).join('\n')}\n\n${say(lang, 'Deliver to:')} ${a['b-place']}\n${say(lang, 'Name:')} ${a['b-name']}\n${say(lang, 'Reply to:')} ${a['b-reach']}${a['b-note'] ? `\n${say(lang, 'Note:')} ${a['b-note']}` : ''}`,
        })}>
        {children}
      </MessageForm>
    </section>
  );
}
