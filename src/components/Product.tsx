'use client';
import Link from 'next/link';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { gradeName, weights } from '@/data/grades';
import type { GradeId, Lang, Weight } from '@/data/types';
import { say } from '@/i18n/live';
import { addToBasket } from '@/lib/basket';
import { link } from '@/lib/links';
import { calm } from '@/lib/motion';
import { amount } from '@/lib/shop';
import { useVisitState } from '@/lib/visit';
import { Weights } from './Weights';

type Chosen = { lang: Lang; id: GradeId; weight: Weight; setWeight: (w: Weight) => void; close: boolean; setClose: (c: boolean) => void };
const Context = createContext<Chosen | null>(null);
function useChosen() {
  const chosen = useContext(Context);
  if (!chosen) throw new Error('Use this inside <ChosenWeight>');
  return chosen;
}

/** Holds the chosen weight, which the picture, the price and the serving text on a product page share. */
export function ChosenWeight({ lang, id, children }: { lang: Lang; id: GradeId; children: ReactNode }) {
  const [weight, setWeight] = useVisitState<Weight>('weight', 2);
  const [close, setClose] = useState(false);
  return <Context value={{ lang, id, weight, setWeight, close, setClose }}>{children}</Context>;
}

/** The picture side: the pile in the chosen weight, or the threads enlarged. All are in place, so one fades into the other. */
export function Pictures({ pile, near, nearAlt }: { pile: string; near: string; nearAlt: string }) {
  const { lang, id, weight, close, setClose } = useChosen();
  const view = useRef<HTMLDivElement>(null);
  // the pile rolls a little as the page moves
  useEffect(() => {
    if (calm()) return;
    const roll = () => view.current?.style.setProperty('--turn', `${Math.min(40, scrollY / 14)}deg`);
    addEventListener('scroll', roll, { passive: true });
    return () => removeEventListener('scroll', roll);
  }, []);
  return (
    <div className="view" ref={view}>
      {weights.map((w) => <img key={w} className={!close && w === weight ? 'pile on' : 'pile'} src={`/img/${id}-${w}.webp`} alt={say(lang, '{w} g of {n} saffron', { w, n: gradeName[id][lang] })} width={820} height={820} />)}
      <img className={close ? 'near on' : 'near'} src={`/img/${id}-close.webp`} alt={nearAlt} width={1000} height={1000} />
      <div className="pics">
        <button type="button" aria-label={pile} aria-pressed={!close} onClick={() => setClose(false)}><img src={`/img/${id}-${weight}.webp`} alt="" width={820} height={820} /></button>
        <button type="button" aria-label={near} aria-pressed={close} onClick={() => setClose(true)}><img src={`/img/${id}-close.webp`} alt="" width={1000} height={1000} /></button>
      </div>
    </div>
  );
}

export function Buy({ legend, add }: { legend: string; add: string }) {
  const { lang, id, weight, setWeight, setClose } = useChosen();
  const [added, setAdded] = useState(false);
  return (
    <div className="deal">
      <Weights lang={lang} name={`${id}-w`} legend={legend} value={weight} onChange={(w) => { setWeight(w); setClose(false); setAdded(false); }} />
      <div className="pay">
        <p className="price serif">{amount(lang, id, weight)}</p>
        <button className="btn" onClick={() => { addToBasket(id, weight); setAdded(true); }}>{add}</button>
      </div>
      <p className="added" role="status">
        {added && <>{`${say(lang, '{w} g of {n} is in your basket.', { w: weight, n: gradeName[id][lang] })} `}<Link href={link(lang, 'basket')}>{say(lang, 'See basket')}</Link></>}
      </p>
    </div>
  );
}

/** How far the chosen weight goes, on the all-red grades. */
export function Enough() {
  const { lang, weight } = useChosen();
  return <span className="much">{say(lang, '{w} g is enough for about {k} pots of rice for four, at 20 threads each.', { w: weight, k: weight * 25 })}</span>;
}
