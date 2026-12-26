import { weights } from '@/data/grades';
import type { Lang, Weight } from '@/data/types';
import { say } from '@/i18n/live';

/** 1, 2 or 5 g. autoComplete is off because lib/visit.ts remembers the choice, not the browser. */
export const Weights = ({ lang, name, legend, value, onChange }: { lang: Lang; name: string; legend: string; value: Weight; onChange: (w: Weight) => void }) => (
  <fieldset className="weights">
    <legend>{legend}</legend>
    {weights.map((w) => (
      <label key={w}>
        <input type="radio" name={name} id={`${name}-${w}`} value={w} checked={w === value} onChange={() => onChange(w)} autoComplete="off" />
        <span>{say(lang, '{w} g', { w })}</span>
      </label>
    ))}
  </fieldset>
);
