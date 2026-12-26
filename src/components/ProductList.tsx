'use client';
import type { ReactNode } from 'react';
import type { Lang, Weight } from '@/data/types';
import { amount } from '@/lib/shop';
import { useVisitState } from '@/lib/visit';
import { Card, type CardText } from './Card';
import { Weights } from './Weights';

const groups = ['all', 'red', 'yellow'] as const;
type Group = (typeof groups)[number];

/** All six grades beside the words about them (children) and the choices that filter them and change the weight. */
export function ProductList({ lang, cards, text, note, children }: { lang: Lang; cards: CardText[]; text: Record<Group | 'show' | 'weight', string>; note: ReactNode; children: ReactNode }) {
  const [group, setGroup] = useVisitState<Group>('list-group', 'all');
  const [weight, setWeight] = useVisitState<Weight>('list-weight', 1);
  return (
    <>
      <div className="choose">
        <div>{children}</div>
        <div className="deal">
          <fieldset className="tabs">
            <legend>{text.show}</legend>
            {groups.map((g) => (
              <label key={g}>
                <input type="radio" name="grp" id={`grp-${g}`} value={g} checked={g === group} onChange={() => setGroup(g)} autoComplete="off" />
                <span>{text[g]}</span>
              </label>
            ))}
          </fieldset>
          <Weights lang={lang} name="list-w" legend={text.weight} value={weight} onChange={setWeight} />
        </div>
        <div className="note">{note}</div>
      </div>
      <div className="grid">
        {cards.map((c) => <Card key={c.id} card={c} weight={weight} price={amount(lang, c.id, weight)} hidden={group !== 'all' && c.group !== group} />)}
      </div>
    </>
  );
}
