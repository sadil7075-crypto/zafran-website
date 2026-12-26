import type { Lang } from '@/data/types';

const at = (degrees: number, radius: number) => {
  const a = ((degrees - 90) * Math.PI) / 180;
  return `${(radius * Math.cos(a)).toFixed(1)} ${(radius * Math.sin(a)).toFixed(1)}`;
};
const petal = `M0 0L${at(-31, 415)}C${at(-27, 492)} ${at(-10, 484)} ${at(0, 516)}C${at(10, 484)} ${at(27, 492)} ${at(31, 415)}Z`;

// One phrase is centred on each petal, so the three in view always read as a whole: six grades / of saffron / one flower.
const phrases: Record<Lang, [string, number][]> = {
  en: [['SIX GRADES', -60], ['OF SAFFRON', 0], ['ONE FLOWER', 60]],
  fa: [['شش نوع', 60], ['زعفران', 0], ['از یک گل', -60]],
};

export function Flower({ lang }: { lang: Lang }) {
  const ring = phrases[lang].flatMap(([text, d]) => [d, d + 180].map((turn) => ({ text, turn })));
  return (
    <svg className="flower" viewBox="-500 -500 1000 1000" aria-hidden="true">
      {[0, 60, 120, 180, 240, 300].map((a, i) => <path key={a} d={petal} transform={`rotate(${a})`} fill={i % 2 ? '#762530' : '#6b1f2a'} />)}
      <circle r="330" fill="#762530" />
      {lang === 'fa'
        // joined Persian letters cannot be bent one by one, so each phrase is turned as a whole
        ? ring.map(({ text, turn }) => <text key={turn} transform={`rotate(${turn})`} y="-342" textAnchor="middle">{text}</text>)
        : <>
            <path id="ring" d="M-345 0A345 345 0 0 1 345 0" fill="none" />
            {ring.map(({ text, turn }) => <text key={turn} transform={`rotate(${turn})`} textAnchor="middle"><textPath href="#ring" startOffset="50%">{text}</textPath></text>)}
          </>}
      {[30, 90, 150, 210, 270, 330].map((q) => <text key={q} className="dot" transform={`rotate(${q})`} y="-349" textAnchor="middle">◆</text>)}
    </svg>
  );
}
