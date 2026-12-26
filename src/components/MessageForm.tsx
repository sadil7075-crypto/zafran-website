'use client';
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import type { Lang } from '@/data/types';
import { plainDigits } from '@/i18n/digits';
import { say, type LiveText } from '@/i18n/live';
import { calm } from '@/lib/motion';
import { email, whatsapp } from '@/lib/shop';
import { recall, remember } from '@/lib/visit';

// Checks the answers, then hands over a ready-written message. Nothing is sent from this site.
const missing: Record<string, LiveText> = {
  'c-name': 'Add your name.', 'c-reach': 'Add an email or phone number so we can reply.', 'c-msg': 'Write a short message.',
  'b-name': 'Add your name.', 'b-reach': 'Add an email or phone number so we can reply.', 'b-place': 'Add the town or city to deliver to.',
};
const emailOrPhone = /^\S+@\S+\.\S+$|^\+?[\d\s()-]{7,}$/;

type Box = HTMLInputElement | HTMLTextAreaElement;
const isBox = (e: unknown): e is Box => e instanceof HTMLInputElement || e instanceof HTMLTextAreaElement;
function problem(box: Box): LiveText | null {
  const value = box.value.trim();
  if (box.required && !value) return missing[box.id];
  if (box.id.endsWith('reach') && !emailOrPhone.test(plainDigits(value))) return 'Check this. It should be an email address or a phone number.';
  return null;
}

// what the last check said about each field: a problem, null when it was fine, nothing when it has not been checked
type Checks = Record<string, LiveText | null>;
const Context = createContext<{ lang: Lang; checks: Checks }>({ lang: 'en', checks: {} });

/** One labelled field with its error message. */
export function Field({ id, label, area, hint, autoComplete, required }: { id: string; label: string; area?: boolean; hint?: string; autoComplete?: string; required?: boolean }) {
  const { lang, checks } = useContext(Context);
  const wrong = checks[id];
  const props = { id, name: id, autoComplete, required, 'aria-describedby': hint && `${id}-h`, 'aria-invalid': wrong === undefined ? undefined : wrong !== null, 'aria-errormessage': wrong ? `${id}-e` : undefined };
  return (
    <div className="f">
      <label htmlFor={id}>{label}</label>
      {area ? <textarea rows={5} {...props} /> : <input type="text" {...props} />}
      {hint && <small id={`${id}-h`}>{hint}</small>}
      <p className="err" id={`${id}-e`} hidden={!wrong}>{wrong && say(lang, wrong)}</p>
    </div>
  );
}

export type Answers = Record<string, string>;
type Written = { subject: string; text: string };
type Props = {
  lang: Lang;
  /** Turns the answers into the message. It runs again when what it depends on changes, so the message stays true. */
  write: (answers: Answers) => Written;
  title: string; messageLabel: string;
  className?: string; hidden?: boolean;
  /** The finished message takes the place of the form, instead of standing under it. */
  swap?: boolean;
  children: ReactNode;
};

export function MessageForm({ lang, write, title, messageLabel, className, hidden, swap, children }: Props) {
  const form = useRef<HTMLFormElement>(null);
  const [checks, setChecks] = useState<Checks>({});
  const [sent, setSent] = useState<{ answers: Answers; time: number } | null>(null);
  const boxes = () => [...form.current!.elements].filter(isBox);
  const check = (box: Box) => {
    const wrong = problem(box);
    setChecks((c) => ({ ...c, [box.id]: wrong }));
    return !wrong;
  };

  // a half-written message is still there after going back; it is kept in memory only
  useLayoutEffect(() => {
    const draft = recall<Answers>('draft');
    if (draft) for (const [name, value] of Object.entries(draft)) (form.current!.elements.namedItem(name) as Box).value = value;
  }, []);
  const answers = () => Object.fromEntries([...new FormData(form.current!)].map(([k, v]) => [k, String(v)]));

  function onInput(e: FormEvent<HTMLFormElement>) {
    remember('draft', answers());
    if (isBox(e.target) && checks[e.target.id]) check(e.target);
  }
  const onBlur = (e: FocusEvent<HTMLFormElement>) => { if (isBox(e.target) && e.target.value) check(e.target); };
  function onSubmit(e: FormEvent) {
    e.preventDefault();
    // the errors are drawn before the focus moves, so the page scrolls to where the field ends up
    const wrong = flushSync(() => boxes().filter((b) => !check(b)));
    if (wrong.length) return wrong[0].focus();
    setSent({ answers: Object.fromEntries(Object.entries(answers()).map(([k, v]) => [k, v.trim()])), time: Date.now() });
  }

  return (
    <>
      <Context value={{ lang, checks }}>
        <form ref={form} noValidate className={className} hidden={hidden || (swap && sent !== null)} onInput={onInput} onBlur={onBlur} onSubmit={onSubmit}>{children}</form>
      </Context>
      <Ready key={sent?.time} lang={lang} title={title} label={messageLabel} message={sent && !hidden ? write(sent.answers) : null}
        className={className} change={swap ? () => { flushSync(() => setSent(null)); boxes()[0].focus(); } : undefined} />
    </>
  );
}

/** The written message, with the ways to send it. */
function Ready({ lang, title, label, message, className, change }: { lang: Lang; title: string; label: string; message: Written | null; className?: string; change?: () => void }) {
  const box = useRef<HTMLDivElement>(null), area = useRef<HTMLTextAreaElement>(null);
  const [copied, setCopied] = useState(false);
  const shown = message !== null;
  useEffect(() => {
    if (!shown) return;
    box.current?.focus();
    box.current?.scrollIntoView({ block: 'center', behavior: calm() ? 'auto' : 'smooth' });
  }, [shown]);

  async function copy() {
    try { await navigator.clipboard.writeText(message!.text); }
    catch { area.current?.select(); document.execCommand('copy'); }
    setCopied(true);
  }
  return (
    <div className={className ? `ready ${className}` : 'ready'} hidden={!shown} tabIndex={-1} ref={box}>
      <h2>{title}</h2>
      <p className="how">{message && say(lang, whatsapp || email ? 'It has not been sent yet. Choose how to send it.' : 'It has not been sent. The shop’s WhatsApp and email still have to be added to this site, so for now you can copy it.')}</p>
      <textarea readOnly rows={9} aria-label={label} ref={area} value={message?.text ?? ''} />
      <div className="acts">
        {message && whatsapp && <a className="btn" href={`https://wa.me/${plainDigits(whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(message.text)}`}>{say(lang, 'Open in WhatsApp')}</a>}
        {message && email && <a className="btn" href={`mailto:${email}?subject=${encodeURIComponent(message.subject)}&body=${encodeURIComponent(message.text)}`}>{say(lang, 'Open in email')}</a>}
        {message && <button type="button" className="btn" onClick={copy}>{say(lang, copied ? 'Copied' : 'Copy message')}</button>}
        {message && change && <button type="button" className="btn quiet" onClick={change}>{say(lang, 'Change it')}</button>}
      </div>
    </div>
  );
}
