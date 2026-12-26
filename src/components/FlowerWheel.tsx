'use client';
import Link from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { GradeId } from '@/data/types';
import { calm } from '@/lib/motion';
import { useVisitState } from '@/lib/visit';

export type Petal = { id: GradeId; href: string; name: string; short: string; see: string };

/** The home page flower: one screen high. It turns a petal, and shows the next grade, for each step scrolled or arrow pressed. children: the drawn flower. */
export function FlowerWheel({ petals, title, previous, next, children }: { petals: Petal[]; title: string; previous: string; next: string; children: ReactNode }) {
  const wheel = useRef<HTMLElement>(null), spin = useRef<HTMLDivElement>(null);
  // the arrows choose a petal; scrolling turns on from there. Both can pass the last petal and carry on round.
  const [chosen, setChosen] = useVisitState<number>('petal', 0);
  const [scrolled, setScrolled] = useState(0);
  const count = petals.length, at = (((chosen + scrolled) % count) + count) % count;

  const turn = useCallback(() => {
    if (!wheel.current || !spin.current) return; // a last scroll can arrive while leaving the page
    // all petals have passed by the time the name leaves the top of the screen
    const t = calm() ? 0 : Math.min(1, Math.max(0, -wheel.current.getBoundingClientRect().top / (innerHeight * 0.6))) * (count - 1);
    const i = Math.floor(t), f = Math.min(1, Math.max(0, (t - i - 0.2) / 0.6));
    spin.current.style.setProperty('--a', `${-(chosen + i + f * f * (3 - 2 * f)) * 60}deg`);
    setScrolled(Math.round(t));
  }, [chosen, count]);

  useLayoutEffect(turn, [turn]);
  useEffect(() => {
    const onScroll = () => { spin.current?.classList.remove('glide'); turn(); };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll, { passive: true });
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); };
  }, [turn]);

  const go = (step: number) => { spin.current?.classList.add('glide'); setChosen(chosen + step); };

  return (
    <section className="wheel" ref={wheel}>
      <div className="stage">
        <h1 className="sr">{title}</h1>
        <div className="spin" ref={spin}>
          {children}
          {petals.map((p, i) => (
            <Link key={p.id} className={i === at ? 'orb on' : 'orb'} style={{ '--i': i }} href={p.href} tabIndex={-1} aria-hidden="true">
              <img src={`/img/${p.id}-1.webp`} alt="" width={820} height={820} />
            </Link>
          ))}
        </div>
        <div className="heart">
          <div className="names" aria-live="polite">
            {petals.map((p, i) => <div key={p.id} className="nm" hidden={i !== at}><h2>{p.name}</h2><p>{p.short}</p><Link className="btn lit" href={p.href}>{p.see}</Link></div>)}
          </div>
          <p className="six" aria-hidden="true">{petals.map((p, i) => <i key={p.id} className={i === at ? 'dia on' : 'dia'} />)}</p>
          <button className="arr prev" aria-label={previous} onClick={() => go(-1)}>←</button>
          <button className="arr next" aria-label={next} onClick={() => go(1)}>→</button>
        </div>
      </div>
    </section>
  );
}
