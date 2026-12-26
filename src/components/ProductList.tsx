'use client';
import type { Lang, Weight } from '@/data/types';
import { amount } from '@/lib/shop';
import { useVisitState } from '@/lib/visit';
import { Card, type CardText } from './Card';
import { Weights } from './Weights';

const groups = ['all', 'red', 'yellow'] as const;
type Group = (typeof groups)[number];

/** All six grades, with the floating bar that filters them and changes the weight. */
export function ProductList({ lang, cards, text }: { lang: Lang; cards: CardText[]; text: Record<Group | 'show' | 'weight', string> }) {
  const [group, setGroup] = useVisitState<Group>('list-group', 'all');
  const [weight, setWeight] = useVisitState<Weight>('list-weight', 1);
  return (
    <>
      <div className="grid">
        {cards.map((c) => <Card key={c.id} card={c} weight={weight} price={amount(lang, c.id, weight)} hidden={group !== 'all' && c.group !== group} />)}
      </div>
      <div className="dock">
        <fieldset className="tabs">
          <legend className="sr">{text.show}</legend>
          {groups.map((g) => (
            <label key={g}>
              <input type="radio" name="grp" id={`grp-${g}`} value={g} checked={g === group} onChange={() => setGroup(g)} autoComplete="off" />
              <span>{text[g]}</span>
            </label>
          ))}
        </fieldset>
        <Weights lang={lang} name="list-w" legend={text.weight} value={weight} onChange={setWeight} />
      </div>
    </>
  );
}
