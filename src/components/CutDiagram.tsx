'use client';
import Link from 'next/link';
import { useState } from 'react';

/** at: how far along the thread it is cut, in %. top: where its line starts, in %. */
export type CutRow = { at: number; top: number; note: string; grades: { href: string; name: string; here: boolean }[] };

/** Where the thread is cut for each grade. Pointing at a row, or reaching it with the keyboard, shows what is kept. here: the row of the product on this page. */
export function CutDiagram({ rows, here, alt }: { rows: CutRow[]; here?: number; alt: string }) {
  const [hot, setHot] = useState<number | null>(null);
  const cool = () => setHot(null);
  const rest = here === undefined ? 100 : rows[here].at;
  return (
    <div className={`cut${here === undefined ? '' : ' set'}${hot === null ? '' : ' hot'}`} style={{ '--x': `${hot ?? rest}%` }}>
      <div className="pic">
        <img className="ghost" src="/img/hero.webp" alt="" width={2000} height={846} />
        <img className="keep" src="/img/hero.webp" alt={alt} width={2000} height={846} />
      </div>
      {rows.map((r, i) => <i key={r.at} className={`line${here !== undefined && here !== i ? ' dim' : ''}`} style={{ left: `${r.at}%`, top: `${r.top}%`, bottom: (rows.length - 1 - i) * 46 + 6 }} />)}
      <ul>
        {rows.map((r) => {
          const warm = () => setHot(r.at);
          return (
            <li key={r.at} style={{ width: `${r.at}%` }} onPointerEnter={warm} onPointerLeave={cool} onFocus={warm} onBlur={cool}>
              {r.grades.map((g) => <Link key={g.href} href={g.href} aria-current={g.here ? 'page' : undefined}>{g.name}</Link>)}
              <span>{r.note}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
