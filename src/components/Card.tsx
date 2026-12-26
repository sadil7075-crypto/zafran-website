import Link from 'next/link';
import type { GradeId } from '@/data/types';

export type CardText = { id: GradeId; group: 'red' | 'yellow'; href: string; name: string; other: { lang: string; dir: string; text: string }; alt: string };

/** One grade in a list. Used by server pages and, with changing weight and price, by ProductList. */
export const Card = ({ card, weight = 1, price, hidden }: { card: CardText; weight?: number; price: string; hidden?: boolean }) => (
  <Link className="card" href={card.href} data-group={card.group} data-grade={card.id} hidden={hidden}>
    <img src={`/img/${card.id}-${weight}.webp`} alt={card.alt} width={820} height={820} loading="lazy" />
    <b>{card.name}</b>
    <span className="nat" lang={card.other.lang} dir={card.other.dir}>{card.other.text}</span>
    <span className="amt">{price}</span>
  </Link>
);
