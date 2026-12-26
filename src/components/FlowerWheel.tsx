'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { GradeId } from '@/data/types';
import { calm, onCalmChange } from '@/lib/motion';
import { useVisitState } from '@/lib/visit';

export type Petal = { id: GradeId; href: string; name: string; short: string; see: string };
type Labels = { title: string; previous: string; next: string; stop: string; start: string };

/** How long each grade is shown before the flower turns to the next one. */
const PAUSE = 4000;
const shape = 'M0 0L-157.5-290C-212.5-368.1-86.2-443.7 0-520C86.2-443.7 212.5-368.1 157.5-290Z';

/** The top of the home page: a flower with one grade on each petal. It turns by itself; arrows, markers and petals turn it too. */
export function FlowerWheel({ petals, labels }: { petals: Petal[]; labels: Labels }) {
  const hero = useRef<HTMLElement>(null), words = useRef<HTMLDivElement>(null);
  const count = petals.length;
  // counts on past the last petal (and below zero), so the flower always turns the short way round
  const [turn, setTurn] = useVisitState<number>('petal', 0);
  const at = ((turn % count) + count) % count;

  // it stands still for people who asked their device for less movement, until they press start
  const less = useSyncExternalStore(onCalmChange, calm, () => false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const still = choice ?? less;

  useEffect(() => {
    if (still) return;
    let seen = true;
    const eye = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.4 });
    eye.observe(hero.current!);
    // it waits while the words are being read or the buttons used, and while nobody can see it
    const busy = () => (matchMedia('(hover: hover)').matches && words.current?.matches(':hover')) || hero.current?.querySelector(':focus-visible');
    const clock = setInterval(() => { if (seen && !document.hidden && !busy()) setTurn(turn + 1); }, PAUSE);
    return () => { clearInterval(clock); eye.disconnect(); };
  }, [turn, still, setTurn]);

  const choose = (i: number) => { const d = (((i - at) % count) + count) % count; setTurn(turn + (d > count / 2 ? d - count : d)); };
  const on = (i: number, name: string) => (i === at ? `${name} on` : name);

  return (
    <section className="hero home" ref={hero}>
      <div className="pick">
        <h1 className="title">{labels.title}</h1>
        <div className="words" ref={words}>
          {/* read aloud only when the visitor turns the flower, not every few seconds */}
          <div className="names" aria-live={still ? 'polite' : 'off'}>
            {petals.map((p, i) => <div key={p.id} className={on(i, 'nm')}><h2>{p.name}</h2><p>{p.short}</p></div>)}
          </div>
          <div className="go">
            <Link className="btn" href={petals[at].href} aria-label={petals[at].see}>{petals.map((p, i) => <span key={p.id} className={on(i, 'see')}>{p.see}</span>)}</Link>
            <button type="button" className="arr prev" aria-label={labels.previous} onClick={() => setTurn(turn - 1)}>←</button>
            <button type="button" className="arr next" aria-label={labels.next} onClick={() => setTurn(turn + 1)}>→</button>
          </div>
        </div>
        <div className="six">
          {petals.map((p, i) => <button key={p.id} type="button" aria-label={p.name} title={p.name} aria-pressed={i === at} onClick={() => choose(i)}><i className={on(i, 'dia')} /></button>)}
          <button type="button" className="hold" aria-label={still ? labels.start : labels.stop} onClick={() => setChoice(!still)}>
            <svg viewBox="0 0 14 14" aria-hidden="true">{still ? <path d="M4 2L12 7L4 12Z" fill="currentColor" /> : <path d="M4 2V12M10 2V12" />}</svg>
          </button>
        </div>
      </div>
      <div className="bed" aria-hidden="true">
        <div className="disc" style={{ '--i': turn }}>
          {petals.map((p, i) => (
            <div key={p.id} className={on(i, 'leaf')} style={{ '--n': i }} onClick={() => choose(i)}>
              <svg viewBox="-212.5 -520 425 520"><path d={shape} /></svg>
              <svg className="lit" viewBox="-212.5 -520 425 520"><path d={shape} /></svg>
              <img src={`/img/${p.id}-1.webp`} alt="" width={820} height={820} />
            </div>
          ))}
        </div>
        <svg className="heart" viewBox="-132 -132 264 264"><circle r="132" /><path d="M0 74C-3 30-24-18-66-38M0 74C0 26 0-10 0-62M0 74C3 30 24-18 66-38" /></svg>
      </div>
    </section>
  );
}
