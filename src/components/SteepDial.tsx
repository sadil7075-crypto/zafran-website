'use client';
import type { ReactNode } from 'react';
import type { Lang } from '@/data/types';
import { say } from '@/i18n/live';
import { useVisitState } from '@/lib/visit';

// minutes, and the colour of the water by then
const brew: [number, [number, number, number]][] = [[0, [255, 246, 226]], [4, [255, 226, 150]], [10, [250, 184, 52]], [20, [243, 146, 0]]];
function colour(minutes: number) {
  const k = Math.max(1, brew.findIndex(([m]) => m >= minutes));
  const [a, from] = brew[k - 1], [b, to] = brew[k];
  const f = (minutes - a) / (b - a);
  return `rgb(${from.map((v, i) => Math.round(v + (to[i] - v) * f)).join(',')})`;
}

/** The orange band. Dragging the minutes changes its colour and the text. title goes above the slider, children below it. */
export function SteepDial({ lang, id, title, children }: { lang: Lang; id: string; title: ReactNode; children: ReactNode }) {
  const [m, setMinutes] = useVisitState<number>('steep', 20);
  return (
    <section className="steep" data-steep="" style={{ '--brew': colour(m) }}>
      <img className="threads" src="/img/scatter.webp" alt="" width={2000} height={840} loading="lazy" />
      <div className="wrap">
        {title}
        <div className="dial">
          <label htmlFor={id}><output htmlFor={id}>{say(lang, m > 1 ? 'After {n} minutes' : m ? 'After 1 minute' : 'Threads in, clock starts', { n: m })}</output></label>
          <input type="range" id={id} min={0} max={20} step={1} value={m} onChange={(e) => setMinutes(+e.target.value)} style={{ '--p': `${m * 5}%` }} autoComplete="off" />
          <p className="note">{say(lang, m < 1 ? 'The water is still clear.' : m < 6 ? 'A little yellow. Too early.' : m < 14 ? 'Getting there. The colour is still coming out.' : m < 20 ? 'Nearly done.' : 'Clear gold. It is ready for the pot.')}</p>
        </div>
        {children}
      </div>
    </section>
  );
}
