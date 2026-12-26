'use client';
import Link from 'next/link';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import type { GradeId } from '@/data/types';
import { calm } from '@/lib/motion';

export type Petal = { id: GradeId; href: string; name: string; short: string; see: string };

/** The home page flower: it turns one petal, and shows the next grade, for each step scrolled. children: the drawn flower. */
export function FlowerWheel({ petals, title, previous, next, children }: { petals: Petal[]; title: string; previous: string; next: string; children: ReactNode }) {
  const wheel = useRef<HTMLElement>(null), spin = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const last = petals.length - 1;
  const room = () => wheel.current!.offsetHeight - innerHeight;
  const turnTo = (petal: number) => spin.current!.style.setProperty('--a', `${-petal * 60}deg`);

  const turn = useCallback(() => {
    if (calm() || !wheel.current?.offsetHeight) return;
    const t = Math.min(1, Math.max(0, -wheel.current.getBoundingClientRect().top / Math.max(1, room()))) * last;
    const i = Math.floor(t), f = Math.min(1, Math.max(0, (t - i - 0.2) / 0.6));
    turnTo(i + f * f * (3 - 2 * f));
    setAt(Math.round(t));
  }, [last]);

  useLayoutEffect(turn, [turn]);
  useEffect(() => {
    addEventListener('scroll', turn, { passive: true });
    addEventListener('resize', turn, { passive: true });
    return () => { removeEventListener('scroll', turn); removeEventListener('resize', turn); };
  }, [turn]);

  const go = (step: number) => {
    const i = (at + step + petals.length) % petals.length;
    if (calm()) { turnTo(i); setAt(i); }
    else scrollTo({ top: wheel.current!.getBoundingClientRect().top + scrollY + (room() * i) / last, behavior: 'smooth' });
  };

  return (
    <section className="wheel" data-wheel="" ref={wheel}>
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
