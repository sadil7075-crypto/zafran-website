'use client';
import { useLayoutEffect, useRef } from 'react';
import { recall, remember } from '@/lib/visit';

/** One question that opens and closes. It is found as it was left when the visitor comes back to the page. */
export function Question({ id, question, answer, open }: { id: string; question: string; answer: string; open: boolean }) {
  const box = useRef<HTMLDetailsElement>(null);
  useLayoutEffect(() => {
    const was = recall<boolean>(id);
    if (was !== undefined && box.current) box.current.open = was;
  }, [id]);
  return (
    <details ref={box} open={open} onToggle={(e) => remember(id, e.currentTarget.open)}>
      <summary>{question}</summary>
      <p>{answer}</p>
    </details>
  );
}
