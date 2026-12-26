'use client';
import Link from 'next/link';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { gradeName } from '@/data/grades';
import type { GradeId, Lang, Weight } from '@/data/types';
import { say } from '@/i18n/live';
import { addToBasket } from '@/lib/basket';
import { link } from '@/lib/links';
import { calm } from '@/lib/motion';
import { amount } from '@/lib/shop';
import { useVisitState } from '@/lib/visit';
import { Weights } from './Weights';

type Chosen = { lang: Lang; id: GradeId; weight: Weight; setWeight: (w: Weight) => void };
const Context = createContext<Chosen | null>(null);
function useChosen() {
  const chosen = useContext(Context);
  if (!chosen) throw new Error('Use this inside <ChosenWeight>');
  return chosen;
}

/** Holds the chosen weight, which the picture, the price and the serving text on a product page share. */
export function ChosenWeight({ lang, id, children }: { lang: Lang; id: GradeId; children: ReactNode }) {
  const [weight, setWeight] = useVisitState<Weight>('weight', 2);
  return <Context value={{ lang, id, weight, setWeight }}>{children}</Context>;
}

/** The pile of saffron. It rolls a little as the page moves. */
export function Pile() {
  const { lang, id, weight } = useChosen();
  const pile = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (calm()) return;
    const roll = () => pile.current?.style.setProperty('--turn', `${Math.min(40, scrollY / 14)}deg`);
    addEventListener('scroll', roll, { passive: true });
    return () => removeEventListener('scroll', roll);
  }, []);
  return (
    <div className="pile" ref={pile}>
      <img src={`/img/${id}-${weight}.webp`} alt={say(lang, '{w} g of {n} saffron', { w: weight, n: gradeName[id][lang] })} width={820} height={820} />
    </div>
  );
}

export function Buy({ legend, add }: { legend: string; add: string }) {
  const { lang, id, weight, setWeight } = useChosen();
  const [added, setAdded] = useState(false);
  return (
    <div className="pcol r">
      <Weights lang={lang} name={`${id}-w`} legend={legend} value={weight} onChange={(w) => { setWeight(w); setAdded(false); }} />
      <p className="price serif">{amount(lang, id, weight)}</p>
      <button className="btn" onClick={() => { addToBasket(id, weight); setAdded(true); }}>{add}</button>
      <p className="added" role="status">
        {added && <>{`${say(lang, '{w} g of {n} is in your basket.', { w: weight, n: gradeName[id][lang] })} `}<Link href={link(lang, 'basket')}>{say(lang, 'See basket')}</Link></>}
      </p>
    </div>
  );
}

/** How far the chosen weight goes, on the all-red grades. */
export function Enough() {
  const { lang, weight } = useChosen();
  return <p className="much">{say(lang, '{w} g is enough for about {k} pots of rice for four, at 20 threads each.', { w: weight, k: weight * 25 })}</p>;
}
